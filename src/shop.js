import { findOrder, listOrders, receipt } from "./orders.js";
import { canLogIn, endSession, hasSession, startSession } from "./session.js";
import { saveVisit } from "./visits.js";

const json = (body, status = 200, headers = {}) =>
  Response.json(body, { status, headers: { "cache-control": "no-store", ...headers } });

async function logIn(request, env) {
  const { email, password } = await request.json().catch(() => ({}));
  if (!(await canLogIn(email, password, env.ACCOUNT))) return json({ error: "Wrong email or password." }, 401);
  return json({ ok: true }, 200, { "set-cookie": startSession() });
}

async function api(request, env, path) {
  if (path === "/api/health") return json({ ok: true, release: env.RELEASE });
  if (path === "/api/login" && request.method === "POST") return logIn(request, env);
  if (path === "/api/logout" && request.method === "POST") return json({ ok: true }, 200, { "set-cookie": endSession() });
  if (request.method !== "GET") return json({ error: "Not allowed." }, 405);
  if (path === "/api/orders") return json({ orders: listOrders() });
  const order = path.match(/^\/api\/orders\/(\d+)$/);
  if (order) {
    const found = findOrder(Number(order[1]));
    return found ? json(found) : json({ error: "No such order." }, 404);
  }
  const receiptFor = path.match(/^\/api\/receipts\/(\d+)$/);
  if (receiptFor) return json({ receipt: receipt(Number(receiptFor[1])) });
  return json({ error: "Not found." }, 404);
}

/** The visitor's first language, for counting visits per language. */
function visitorLanguage(request) {
  return request.headers.get("accept-language").split(",")[0];
}

export default {
  async fetch(request, env, ctx) {
    const { pathname, origin } = new URL(request.url);
    if (pathname.startsWith("/api/")) return api(request, env, pathname);
    const language = visitorLanguage(request);
    ctx.waitUntil(saveVisit(`${pathname}#${language}`));
    if (pathname.startsWith("/dashboard") && !hasSession(request)) return Response.redirect(`${origin}/login/`, 302);
    return env.ASSETS.fetch(request);
  },
};
