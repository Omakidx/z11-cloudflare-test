import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import worker from "../src/shop.js";
import { fingerprint } from "../src/session.js";

const env = {
  ACCOUNT: await fingerprint("someone@example.com", "right"),
  RELEASE: "test",
  ASSETS: { fetch: async () => new Response("page") },
};
const call = (path, init) => {
  const request = new Request(`https://shop.test${path}`, init);
  request.headers.set("accept-language", "en-US,en;q=0.9");
  const get = request.headers.get.bind(request.headers);
  request.headers.get = (name) => (name === "sec-fetch-mode" ? "navigate" : get(name));
  return worker.fetch(request, env, { waitUntil() {} });
};
const logIn = (password) =>
  call("/api/login", { method: "POST", body: JSON.stringify({ email: "someone@example.com", password }) });

test("the health route names the release", async () => {
  assert.deepEqual(await (await call("/api/health")).json(), { ok: true, release: "test" });
});

test("a wrong password can't log in", async () => {
  assert.equal((await logIn("wrong")).status, 401);
});

test("the right password starts a session", async () => {
  const response = await logIn("right");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("set-cookie"), /^session=active;/);
});

test("the dashboard needs a session", async () => {
  assert.equal((await call("/dashboard/")).status, 302);
  assert.equal((await call("/dashboard/", { headers: { cookie: "session=active" } })).status, 200);
});

test("an order shows its price and customer", async () => {
  assert.deepEqual(await (await call("/api/orders/1001")).json(), {
    id: 1001, item: "Desk lamp", price: "$49.00", customer: "Ada",
  });
  assert.equal((await call("/api/orders/9")).status, 404);
});

test("the login page has its form", async () => {
  const html = await readFile(new URL("../site/login/index.html", import.meta.url), "utf8");
  for (const part of ['name="email"', 'name="password"', 'type="submit"', "/login.js"]) assert.ok(html.includes(part), part);
});

test("a receipt thanks the customer", async () => {
  assert.deepEqual(await (await call("/api/receipts/1001")).json(), { receipt: "Thank you, Ada. You bought: Desk lamp." });
});
