// Builds the help site: wraps each page in the shared layout and checks that its links lead somewhere.
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";

const here = (path) => new URL(path, import.meta.url);
const names = (await readdir(here("pages/"))).filter((name) => name.endsWith(".html"));
const known = new Set(["/", ...names.filter((name) => name !== "index.html").map((name) => `/${name.slice(0, -5)}`)]);

await rm(here("dist/"), { recursive: true, force: true });
await mkdir(here("dist/"));
for (const name of names) {
  const body = await readFile(here(`pages/${name}`), "utf8");
  const title = body.match(/<h1>([^<]+)<\/h1>/)?.[1];
  if (!title) throw new Error(`${name} has no heading`);
  for (const [, link] of body.matchAll(/href="(\/[^"#?]*)"/g))
    if (!known.has(link)) throw new Error(`${name} links to ${link}, which does not exist`);
  await writeFile(here(`dist/${name}`), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>${title} · Corner Shop help</title>
</head>
<body>
${body.trim()}
</body>
</html>
`);
}
console.log(`Built ${names.length} pages.`);
