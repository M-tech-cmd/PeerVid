import * as Sentry from "@sentry/node"


Sentry.init({
  dsn: "https://60ff5f6bd73f37ba7738aba5656ace53@o4509944026103808.ingest.us.sentry.io/4510855846297600",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true,
});