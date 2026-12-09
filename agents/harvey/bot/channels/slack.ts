import { slackChannel } from "@grok/agent-sdk/channels/slack";

export default slackChannel({
  envPrefix: "HARVEY",
  suggestedPrompts: [
    {
      title: "Priorizar",
      message: "Compare duas demandas e me diga o que priorizar na próxima wave.",
    },
    {
      title: "Pendências",
      message: "Tenho respostas pendentes no Slack? Faça um digest sem enviar nada.",
    },
    {
      title: "Incidente",
      message: "Monte a timeline e o estado atual deste incidente — sem publicar.",
    },
    {
      title: "Métrica",
      message: "Quantos 5xx o billing teve nas últimas 24h?",
    },
  ],
  suggestedPromptsTitle: "Billing AI",
});
