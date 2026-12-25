import { withSentry } from "@sentry/cloudflare";
import shop from "./shop.js";

/** Where errors are reported. A DSN can only send, so it may be public. */
const SENTRY_DSN = "https://51540c5f20eb3c6af6aa26be94d01696@o4512650517413888.ingest.us.sentry.io/4512662855876608";

/** Made-up personal data on every error, to prove that Z11 never keeps or shows any of it. */
const withMadeUpPerson = (event) => ({
  ...event,
  user: { email: "made-up.person@example.com", ip_address: "203.0.113.7" },
  request: { ...event.request, cookies: { session: "made-up-cookie" }, data: '{"card":"made-up-card"}' },
});

export default withSentry(
  (env) => ({ dsn: SENTRY_DSN, release: env.RELEASE, environment: "production", beforeSend: withMadeUpPerson }),
  shop,
);
