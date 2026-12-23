// Makes a new made-up account: the details go to .env.test-account, only the fingerprint is committed.
import { randomBytes } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { fingerprint } from "../src/session.js";

const email = "shopper@example.com";
const password = randomBytes(18).toString("base64url");
await writeFile(".env.test-account", `TEST_EMAIL=${email}\nTEST_PASSWORD=${password}\n`, { mode: 0o600 });
const config = await readFile("wrangler.jsonc", "utf8");
await writeFile("wrangler.jsonc", config.replace(/("ACCOUNT": ")[^"]*/, `$1${await fingerprint(email, password)}`));
console.log("Saved .env.test-account and updated wrangler.jsonc.");
