# Next.js starter

[![Deploy to Flisk Ship](https://ship.flisk.si/button.svg)](https://ship.flisk.si/deploy?url=https://github.com/flisk-sh/flisk-template-next-app)

A small Next.js app that works: a page rendered on the server, an API route and a test. React 19, TypeScript, App Router.

## Start your own

Press **Use this template** on GitHub, or copy the files without the history:

```bash
npx degit flisk-sh/flisk-template-next-app my-app
cd my-app
npm install
npm run dev
```

Open http://localhost:3000. You need Node.js 22 or newer.

## Where things are

| File | What it is |
| --- | --- |
| `app/page.tsx` | the page |
| `app/todos.tsx` | the part that runs in the browser |
| `app/api/todos/route.ts` | the API |
| `lib/todos.ts` | the data, kept in memory: put your database here |
| `test/app.test.mjs` | starts the built app and uses it over HTTP |

## Check it

```bash
npm run lint && npm run typecheck && npm run build && npm test
```

## Deploy it

Press **Deploy to Flisk Ship** above: one press, and Ship signs you in with GitHub and puts this template online. For your own copy, change the repository in the button's link, or paste its name at [ship.flisk.si](https://ship.flisk.si). Ship runs `npm ci`, `npm run build` and `npm start`, and gives you a public address.

Any host that runs a Node app works the same way: `npm run build`, then `npm start` with `PORT` set. There is a [`Dockerfile`](Dockerfile) too.

## Use it in a Flisk project

[Flisk](https://github.com/flisk-sh/flisk-cli) runs several services together on your computer. This repo already includes a [`service.json`](service.json) that registers the resource as `next-web`, so Flisk picks it up when this folder is inside a Flisk project.

```bash
# from the folder that contains this template
flisk up
```

To add a second copy to the same project, give it another resource name, unique across Flisk projects that share one Docker daemon:

```bash
flisk resource next-web-copy --type bring-your-own --stack shop --dockerfile ./Dockerfile --health-path / --yes
```

After `flisk up`, open the URL printed by `flisk status` (for a web UI like this one it is the host-root URL, not `/api/next-web`). The container contract is in [docs/byo.md](https://github.com/flisk-sh/flisk-cli/blob/main/docs/byo.md).

## Where it comes from

Started from create-next-app 16 and kept here as ordinary code, so you can read, change and deploy it. It is not an official release of that project.
