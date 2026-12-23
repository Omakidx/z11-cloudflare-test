// Waits until the live shop says it runs the given commit. Usage: wait-for-release.mjs <origin> <commit> [seconds]
const [origin, commit, seconds = "480"] = process.argv.slice(2);
const end = Date.now() + Number(seconds) * 1000;
let live;
while (Date.now() < end) {
  live = await fetch(`${origin}/api/health`, { redirect: "manual", signal: AbortSignal.timeout(10_000) })
    .then((response) => response.json()).then(({ release }) => release).catch(() => undefined);
  if (live === commit) {
    console.log(`${commit} is live.`);
    process.exit(0);
  }
  await new Promise((resolve) => setTimeout(resolve, 5000));
}
console.error(`${commit} did not go live. The site runs ${live ?? "nothing that answers"}.`);
process.exit(1);
