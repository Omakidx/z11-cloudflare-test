import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("the help site builds", async () => {
  execFileSync(process.execPath, ["build.mjs"], { cwd: new URL("..", import.meta.url), stdio: "pipe" });
  assert.match(await readFile(new URL("../dist/delivery.html", import.meta.url), "utf8"), /<title>Delivery/);
});
