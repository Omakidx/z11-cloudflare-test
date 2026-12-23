# Corner Shop

A tiny shop used to test monitoring and recovery. It holds no real accounts, orders or data.

- `src/` and `site/`: the shop, a Cloudflare Worker with static files, at https://cf-test.z11.dev
- `pages-site/`: its help pages, a separate Cloudflare Pages site

Cloudflare builds and releases the shop on every push to `main`, and the help pages when `pages-site/` changes.
The `production` environment on GitHub shows a release once the live shop runs that commit.

```bash
npm ci
npm test
npm run test:pages
npm run dev
```

`node scripts/make-account.mjs` makes a new test account. Its details stay in `.env.test-account`, which is never committed.
