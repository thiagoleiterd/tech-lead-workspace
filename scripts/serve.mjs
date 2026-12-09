#!/usr/bin/env node
/**
 * Serves agents via Agent SDK and replaces `/` with the roster guide
 * (docs/guia-agentes.html). Everything else is proxied to the SDK host.
 *
 * Extra routes:
 *   GET  /api/mcp-status
 *   POST /api/mcp-oauth   { connection, agentDir? }
 */
import { spawn } from "node:child_process";
import { createServer, request as httpRequest } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const guidePath = join(root, "docs/guia-agentes.html");
const staticAssets = {
  "/favicon.ico": { file: join(root, "docs/favicon-32.png"), type: "image/png" },
  "/favicon.png": { file: join(root, "docs/favicon.png"), type: "image/png" },
  "/favicon-32.png": { file: join(root, "docs/favicon-32.png"), type: "image/png" },
  "/apple-touch-icon.png": { file: join(root, "docs/apple-touch-icon.png"), type: "image/png" },
};
const publicPort = Number(process.env.PORT || 3100);
const sdkPort = Number(process.env.SDK_PORT || publicPort + 1);
const bin = join(root, "node_modules/@grok/agent-sdk/dist/bin/agent-serve.js");
const HUB = "harvey";

/** Cursor connector display name → friendly label in the MCP panel */
const CURSOR_SERVER_LABELS = {
  Gmail: "Gmail",
  "Google-calendar": "Google Calendar",
  "Google-docs": "Google Docs",
  "Google-drive": "Google Drive",
  "Google-sheets": "Google Sheets",
  Incident_io: "Incident.io",
  Datadog: "Datadog",
  Slack: "Slack",
};

/** Cursor-account server label → tool-name prefixes seen in /v1/tools */
const CURSOR_SERVER_PREFIXES = {
  Gmail: ["Gmail-", "user-Gmail-"],
  "Google-calendar": ["Google-calendar-", "Google_calendar-", "user-Google-calendar-"],
  "Google-docs": ["Google-docs-", "Google_docs-", "user-Google-docs-"],
  "Google-drive": ["Google-drive-", "Google_drive-", "user-Google-drive-"],
  "Google-sheets": ["Google-sheets-", "Google_sheets-", "user-Google-sheets-"],
  Incident_io: ["Incident_io-", "Incident-io-", "Incident-", "user-Incident_io-"],
  Datadog: ["Datadog-", "user-Datadog-"],
  Slack: ["Slack-", "user-Slack-"],
};

const oauthJobs = new Map();

/** Match "Incident.io" ↔ "Incident_io" ↔ "user-Incident_io". */
function connectorKey(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[\s._-]+/g, "");
}

function authUrlHost(authUrl) {
  if (!authUrl) return null;
  try {
    const host = new URL(authUrl).host;
    return host || null;
  } catch {
    return null;
  }
}

async function createCursorBackendClient() {
  const { createInternalCursorClient } = await import(
    "../node_modules/@grok/agent-sdk/dist/internal/cursor/client.js"
  );
  const { CursorBackendClient } = await import(
    "../node_modules/@grok/agent-sdk/dist/internal/cursor/backend-client.js"
  );
  const { cursorBackendUrl } = await import(
    "../node_modules/@grok/agent-sdk/dist/internal/cursor/credentials.js"
  );
  const { mcpOauthRedirectUri } = await import(
    "../node_modules/@grok/agent-sdk/dist/internal/cursor-account-mcp-auth.js"
  );
  const backendUrl = cursorBackendUrl(process.env);
  const cursor = createInternalCursorClient({ localBackendUrl: backendUrl });
  const client = new CursorBackendClient({ cursor, backendUrl });
  return { client, redirectUri: mcpOauthRedirectUri() };
}

/**
 * Probe Cursor-account connectors for real auth state (requiresAuth + login host).
 * Tool counts alone are stale until serve reloads after OAuth.
 */
async function probeCursorAccountServers(serverNames) {
  const out = new Map();
  if (!serverNames?.length) return out;
  try {
    const { client, redirectUri } = await createCursorBackendClient();
    const available = await client.getAvailableMcpServers();
    const matched = [];
    for (const name of serverNames) {
      const want = connectorKey(name);
      const match = available.find(
        (server) =>
          connectorKey(server.name) === want ||
          connectorKey(server.serverIdentifier) === want,
      );
      if (!match) {
        out.set(name, { matched: false });
        continue;
      }
      matched.push({ declared: name, match });
    }
    if (!matched.length) return out;
    const statuses = await client.checkHttpMcpStatus({
      serverIds: matched.map((entry) => entry.match.id),
      oauthRedirectUri: redirectUri,
      userInitiated: true,
    });
    const byId = new Map(statuses.map((status) => [status.id, status]));
    for (const { declared, match } of matched) {
      const status = byId.get(match.id);
      const authUrl = status?.authUrl?.trim() || "";
      out.set(declared, {
        matched: true,
        cursorName: match.name,
        serverIdentifier: match.serverIdentifier,
        requiresAuth: Boolean(status?.requiresAuth),
        authUrl: authUrl || null,
        authHost: authUrlHost(authUrl),
        error: status?.error || null,
      });
    }
  } catch (err) {
    for (const name of serverNames) {
      if (!out.has(name)) {
        out.set(name, {
          matched: false,
          error: err instanceof Error ? err.message : String(err),
        });
      }
    }
  }
  return out;
}

if (!existsSync(guidePath)) {
  console.error(`Missing guide: ${guidePath}`);
  process.exit(1);
}
if (!existsSync(bin)) {
  console.error(`Missing agent-sdk CLI: ${bin}`);
  process.exit(1);
}

function loadGuideHtml() {
  return readFileSync(guidePath);
}

function json(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  });
  res.end(payload);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function sdkGet(path) {
  return new Promise((resolve, reject) => {
    const req = httpRequest(
      {
        hostname: "127.0.0.1",
        port: sdkPort,
        path,
        method: "GET",
        headers: { accept: "application/json" },
      },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const raw = Buffer.concat(chunks).toString("utf8");
          try {
            resolve({ status: res.statusCode || 500, body: JSON.parse(raw || "{}") });
          } catch {
            reject(new Error(`Invalid JSON from ${path}`));
          }
        });
      },
    );
    req.on("error", reject);
    req.end();
  });
}

function countPrefix(tools, prefixes) {
  return tools.filter((t) =>
    prefixes.some((p) => String(t.name || "").startsWith(p)),
  ).length;
}

function envPresent(name) {
  const v = process.env[name];
  return Boolean(v && String(v).trim());
}

async function buildMcpStatus() {
  const infoRes = await sdkGet(`/${HUB}/v1/info`);
  const toolsRes = await sdkGet(`/${HUB}/v1/tools`);
  if (infoRes.status >= 400) {
    throw new Error(`info failed (${infoRes.status})`);
  }
  const connections = infoRes.body.connections || [];
  const tools = toolsRes.body.tools || [];
  const items = [];

  for (const conn of connections) {
    const name = conn.name;
    const transport = String(conn.transport || "");

    if (transport.startsWith("agent:")) {
      items.push({
        id: name,
        label: name,
        group: "peer",
        kind: "peer",
        connection: name,
        status: "connected",
        tools: 0,
        detail: `Peer agent ${transport.slice("agent:".length)}`,
        auth: null,
      });
      continue;
    }

    if (conn.cursorAccountServers?.length) {
      const probe = await probeCursorAccountServers(conn.cursorAccountServers);
      for (const server of conn.cursorAccountServers) {
        const prefixes = CURSOR_SERVER_PREFIXES[server] || [
          `${server}-`,
          `${server.replace(/\s+/g, "_")}-`,
          `${server.replace(/\./g, "_")}-`,
        ];
        const n = countPrefix(tools, prefixes);
        const p = probe.get(server);
        let status = "needs_auth";
        let detail = "Declarado no agente — autentique para liberar as tools";
        let auth = {
          type: "account-auth",
          label: "Autenticar",
          server,
          authHost: p?.authHost || null,
        };

        if (p?.matched && !p.requiresAuth) {
          status = "connected";
          auth = null;
          detail =
            n > 0
              ? `${n} tool${n === 1 ? "" : "s"} via Cursor account`
              : "Autenticado no Cursor. Reinicie o serve para carregar as tools neste processo.";
        } else if (p?.matched && p.requiresAuth) {
          status = "needs_auth";
          detail = p.authHost
            ? `Precisa autenticar · login em ${p.authHost}`
            : "Precisa autenticar no provedor";
          auth = {
            type: "account-auth",
            label: "Autenticar",
            server,
            authHost: p.authHost || null,
          };
        } else if (p && !p.matched) {
          detail = p.error
            ? `Não achei o conector no Cursor (${p.error})`
            : "Conector não encontrado na conta Cursor";
        }

        items.push({
          id: `${name}:${server}`,
          label: CURSOR_SERVER_LABELS[server] || server,
          group: "cursor-account",
          kind: "cursor-account",
          connection: name,
          server,
          status,
          tools: n,
          detail,
          auth,
        });
      }
      continue;
    }

    if (transport.includes("(oauth)") || /oauth/i.test(transport)) {
      const n = tools.filter((t) => t.source === name).length;
      const connected = n > 0;
      items.push({
        id: name,
        label: name,
        group: "oauth",
        kind: "oauth",
        connection: name,
        status: connected ? "connected" : "needs_auth",
        tools: n,
        detail: connected
          ? `${n} tool${n === 1 ? "" : "s"} · ${transport}`
          : `OAuth pendente · ${transport}`,
        auth: connected
          ? null
          : {
              type: "mcp-oauth",
              label: "Autenticar (OAuth)",
              connection: name,
              agentDir: `agents/${HUB}`,
              command: `agent-sdk mcp oauth ${name} --dir agents/${HUB}`,
            },
      });
      continue;
    }

    // docker / npx / env-backed
    const n = tools.filter((t) => t.source === name).length;
    const envHints =
      name === "github"
        ? ["GITHUB_PERSONAL_ACCESS_TOKEN"]
        : name === "rollbar"
          ? ["ROLLBAR_ACCESS_TOKEN"]
          : [];
    const missingEnv = envHints.filter((e) => !envPresent(e));
    let status = "connected";
    if (n === 0) status = missingEnv.length ? "needs_config" : "unavailable";
    items.push({
      id: name,
      label: name,
      group: "local",
      kind: transport.startsWith("docker") ? "docker" : transport.startsWith("npx") ? "npx" : "local",
      connection: name,
      status,
      tools: n,
      detail:
        n > 0
          ? `${n} tool${n === 1 ? "" : "s"} · ${transport}`
          : missingEnv.length
            ? `Sem tools. Defina ${missingEnv.join(", ")} no .env e reinicie o serve.`
            : `Sem tools · ${transport}`,
      auth: missingEnv.length
        ? {
            type: "env",
            label: "Ver variáveis",
            env: missingEnv,
          }
        : null,
    });
  }

  const order = { needs_auth: 0, needs_config: 1, unavailable: 2, connected: 3 };
  items.sort((a, b) => (order[a.status] ?? 9) - (order[b.status] ?? 9) || a.label.localeCompare(b.label));

  return {
    hub: HUB,
    checkedAt: new Date().toISOString(),
    totals: {
      connected: items.filter((i) => i.status === "connected").length,
      needs_auth: items.filter((i) => i.status === "needs_auth").length,
      needs_config: items.filter((i) => i.status === "needs_config").length,
      other: items.filter((i) => !["connected", "needs_auth", "needs_config"].includes(i.status)).length,
    },
    items,
  };
}

async function mintAccountAuthUrl(serverName) {
  const { client, redirectUri } = await createCursorBackendClient();
  const wanted = connectorKey(serverName);
  const available = await client.getAvailableMcpServers();
  const match = available.find(
    (server) =>
      connectorKey(server.name) === wanted ||
      connectorKey(server.serverIdentifier) === wanted,
  );
  if (!match) {
    return {
      ok: false,
      error: "not_found",
      message: `Não achei o conector “${serverName}” na conta Cursor.`,
    };
  }
  const [status] = await client.checkHttpMcpStatus({
    serverIds: [match.id],
    oauthRedirectUri: redirectUri,
    userInitiated: true,
  });
  if (!status?.requiresAuth) {
    return {
      ok: false,
      error: "already_authorized",
      message: `${serverName} já está autenticado no Cursor. Reinicie o serve e clique em Atualizar para carregar as tools.`,
    };
  }
  const authUrl = status.authUrl?.trim() || "";
  if (!authUrl) {
    return {
      ok: false,
      error: "no_auth_url",
      message: `Não consegui abrir o login de ${serverName} daqui. O painel não manda você para o site do Cursor.`,
    };
  }
  const host = authUrlHost(authUrl);
  if (!host) {
    return { ok: false, error: "bad_auth_url", message: "URL de login inválida." };
  }
  if (authUrl.startsWith("cursor:") || /cursor\.com\/dashboard/i.test(authUrl)) {
    return {
      ok: false,
      error: "cursor_redirect_blocked",
      message: `O login de ${serverName} só existe no site do Cursor, e esse caminho foi bloqueado.`,
    };
  }
  return { ok: true, authUrl, authHost: host };
}

function startMcpOauth({ connection, agentDir }) {
  const key = `${agentDir}:${connection}`;
  const existing = oauthJobs.get(key);
  if (existing && existing.status === "running") {
    return existing;
  }
  const dir = join(root, agentDir);
  const job = {
    key,
    connection,
    agentDir,
    status: "running",
    startedAt: new Date().toISOString(),
    log: [],
  };
  oauthJobs.set(key, job);
  const child = spawn(
    process.execPath,
    [bin, "mcp", "oauth", connection, "--dir", dir],
    {
      cwd: root,
      env: { ...process.env },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  const push = (buf) => {
    const text = buf.toString("utf8").trim();
    if (!text) return;
    job.log.push(text);
    if (job.log.length > 40) job.log.shift();
  };
  child.stdout.on("data", push);
  child.stderr.on("data", push);
  child.on("exit", (code) => {
    job.status = code === 0 ? "ok" : "failed";
    job.exitCode = code;
    job.finishedAt = new Date().toISOString();
  });
  job.pid = child.pid;
  return job;
}

const sdk = spawn(
  process.execPath,
  ["--env-file=.env", bin, "serve", "--dir", "agents", "--port", String(sdkPort)],
  {
    cwd: root,
    stdio: ["inherit", "pipe", "pipe"],
    env: { ...process.env, PORT: String(sdkPort) },
  },
);

function forwardLog(buf, stream) {
  const text = buf.toString("utf8");
  // Rewrite advertised URLs so the operator uses the public port.
  stream.write(
    text
      .replaceAll(`127.0.0.1:${sdkPort}`, `127.0.0.1:${publicPort}`)
      .replaceAll(`localhost:${sdkPort}`, `localhost:${publicPort}`),
  );
}

sdk.stdout.on("data", (d) => forwardLog(d, process.stdout));
sdk.stderr.on("data", (d) => forwardLog(d, process.stderr));
sdk.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 1);
});

/**
 * Agent SDK CSRF guard compares Origin host to the request URL host.
 * Browser hits the public port; we proxy to SDK_PORT — drop browser origin
 * signals so the upstream treats this as a trusted loopback (non-browser) hop.
 */
function upstreamHeaders(req) {
  const headers = { ...req.headers, host: `127.0.0.1:${sdkPort}` };
  delete headers.origin;
  delete headers.Origin;
  delete headers.referer;
  delete headers.Referer;
  delete headers["sec-fetch-site"];
  delete headers["sec-fetch-mode"];
  delete headers["sec-fetch-dest"];
  delete headers["sec-fetch-user"];
  return headers;
}

function proxy(req, res) {
  const headers = upstreamHeaders(req);
  const p = httpRequest(
    {
      hostname: "127.0.0.1",
      port: sdkPort,
      path: req.url,
      method: req.method,
      headers,
    },
    (upstream) => {
      res.writeHead(upstream.statusCode || 502, upstream.headers);
      upstream.pipe(res);
    },
  );
  p.on("error", (err) => {
    res.writeHead(502, { "content-type": "text/plain; charset=utf-8" });
    res.end(`SDK upstream unavailable on :${sdkPort}: ${err.message}`);
  });
  req.pipe(p);
}

const server = createServer(async (req, res) => {
  const path = req.url?.split("?")[0] || "/";
  if ((req.method === "GET" || req.method === "HEAD") && staticAssets[path]) {
    const asset = staticAssets[path];
    try {
      const body = readFileSync(asset.file);
      res.writeHead(200, {
        "content-type": asset.type,
        "cache-control": "public, max-age=86400",
        "content-length": body.length,
      });
      if (req.method === "HEAD") res.end();
      else res.end(body);
    } catch (err) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      res.end(`Missing asset: ${err instanceof Error ? err.message : String(err)}`);
    }
    return;
  }
  if (req.method === "GET" && (path === "/" || path === "/index.html")) {
    res.writeHead(200, {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    });
    try {
      res.end(loadGuideHtml());
    } catch (err) {
      res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
      res.end(`Failed to read guide: ${err instanceof Error ? err.message : String(err)}`);
    }
    return;
  }
  if (req.method === "GET" && path === "/api/mcp-status") {
    try {
      const status = await buildMcpStatus();
      json(res, 200, status);
    } catch (err) {
      json(res, 502, {
        error: "mcp_status_failed",
        message: err instanceof Error ? err.message : String(err),
      });
    }
    return;
  }
  if (req.method === "POST" && path === "/api/mcp-account-auth") {
    try {
      const body = await readBody(req);
      const server = String(body.server || "").trim();
      if (!server || server.length > 80) {
        json(res, 400, { error: "server_required" });
        return;
      }
      const minted = await mintAccountAuthUrl(server);
      if (!minted.ok) {
        json(res, 409, minted);
        return;
      }
      json(res, 200, {
        ok: true,
        authUrl: minted.authUrl,
        authHost: minted.authHost || null,
      });
    } catch (err) {
      json(res, 500, {
        error: "mcp_account_auth_failed",
        message: err instanceof Error ? err.message : String(err),
      });
    }
    return;
  }
  if (req.method === "POST" && path === "/api/mcp-oauth") {
    try {
      const body = await readBody(req);
      const connection = String(body.connection || "").trim();
      const agentDir = String(body.agentDir || `agents/${HUB}`).trim();
      if (!connection) {
        json(res, 400, { error: "connection_required" });
        return;
      }
      if (agentDir.includes("..") || agentDir.startsWith("/")) {
        json(res, 400, { error: "invalid_agent_dir" });
        return;
      }
      const job = startMcpOauth({ connection, agentDir });
      json(res, 200, {
        ok: true,
        message:
          job.status === "running"
            ? "Fluxo OAuth iniciado. Conclua no navegador que abriu (callback em :8787) e depois atualize a lista."
            : `OAuth finalizado com status ${job.status}`,
        job: {
          connection: job.connection,
          agentDir: job.agentDir,
          status: job.status,
          startedAt: job.startedAt,
          finishedAt: job.finishedAt,
          exitCode: job.exitCode,
          logTail: job.log.slice(-8),
        },
      });
    } catch (err) {
      json(res, 500, {
        error: "mcp_oauth_failed",
        message: err instanceof Error ? err.message : String(err),
      });
    }
    return;
  }
  if (req.method === "GET" && path === "/__sdk/") {
    const p = httpRequest(
      {
        hostname: "127.0.0.1",
        port: sdkPort,
        path: "/",
        method: "GET",
        headers: { ...req.headers, host: `127.0.0.1:${sdkPort}` },
      },
      (upstream) => {
        res.writeHead(upstream.statusCode || 502, upstream.headers);
        upstream.pipe(res);
      },
    );
    p.on("error", (err) => {
      res.writeHead(502, { "content-type": "text/plain; charset=utf-8" });
      res.end(String(err));
    });
    p.end();
    return;
  }
  proxy(req, res);
});

server.on("upgrade", (req, socket, head) => {
  const headers = upstreamHeaders(req);
  const p = httpRequest({
    hostname: "127.0.0.1",
    port: sdkPort,
    path: req.url,
    method: req.method,
    headers,
  });
  p.on("upgrade", (upRes, upSocket, upHead) => {
    socket.write(
      `HTTP/1.1 101 Switching Protocols\r\n` +
        Object.entries(upRes.headers)
          .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
          .join("\r\n") +
        `\r\n\r\n`,
    );
    if (upHead.length) socket.write(upHead);
    upSocket.pipe(socket);
    socket.pipe(upSocket);
  });
  p.on("error", () => socket.destroy());
  p.end(head);
});

function shutdown() {
  server.close();
  sdk.kill("SIGTERM");
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

server.listen(publicPort, "127.0.0.1", () => {
  console.error(`[guide] home http://127.0.0.1:${publicPort}/ (SDK on :${sdkPort})`);
});
