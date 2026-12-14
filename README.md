# AAA Events

The website of AAA Events: the next event and every past one, with lineups, flyers and photos.
Sister site of [AAA Artists](https://aaaartists.co).

Next.js 16 static export, served by a Cloudflare Worker with static assets. Event data lives in
`data/events/*.yml`; read [data/events/README.md](data/events/README.md) before editing it.

## Run locally

```sh
npm ci
npm run dev        # http://localhost:3000
npm run check      # date rules and event data validation
npm run build      # static export in ./out
```

## How changes ship

1. Open a pull request into `main`. CI runs the checks; the title must follow Conventional
   Commits (`feat: ...`, `fix(events): ...`) because it becomes the squash commit.
2. Merging deploys **staging** (`aaa-events-staging` on workers.dev).
3. **Production** is the manual "Deploy production" workflow, from `main`, and waits for
   approval on the `production` environment.

The site decides which night is "next" when it is built. Staging rebuilds itself every morning;
production does not, so **run "Deploy production" the morning after every event** to move it into
the archive (until then the browser hides its tickets). GitHub switches off scheduled workflows in
public repos after 60 days without activity: if the daily staging run stops, re-enable it under
Actions.

Each GitHub environment needs the `CLOUDFLARE_ACCOUNT_ID` variable and a
`CLOUDFLARE_API_TOKEN` secret (Workers Scripts: Edit, scoped to the AAA account).

Until launch every page is sent with `X-Robots-Tag: noindex` (see `public/_headers`). Remove
it, and add the aaaevents.co custom domain to `wrangler.jsonc`, when the domain moves to
Cloudflare.
