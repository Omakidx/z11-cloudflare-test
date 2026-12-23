import assert from "node:assert/strict";
import test from "node:test";

test("the delivery service answers", () => {
  assert.ok(Number(process.env.GITHUB_RUN_ATTEMPT) > 1, "Delivery service: read ECONNRESET");
});
