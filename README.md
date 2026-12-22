# Personal portfolio · Next.js

[**Visit my current portfolio ↗**](https://hoanglh.id.vn/) &nbsp; · &nbsp; [GitHub profile](https://github.com/hoanglh-dev) &nbsp; · &nbsp; [C# code sample](https://github.com/hoanglh-dev/dotnet-clean-arch-api)

This repository contains an earlier portfolio built with Next.js, TypeScript and Tailwind CSS. It explores scroll-driven 3D scenes alongside a project gallery, publications and a contact form.

## Explore the code

| Feature | Implementation |
| --- | --- |
| Page composition | [Home page](app/page.tsx) loads browser-only 3D components dynamically. |
| Three-dimensional scene | [Phoenix model](components/PhoenixModel.tsx) and [scroll controller](components/PhoenixScroller.tsx) connect the scene to the visitor’s position on the page. |
| Responsive graphics | [Clouds](components/ResponsiveClouds.tsx) adapt the background to the viewport. |
| Content | [Project and publication data](data/index.ts) is separate from the components that render it. |
| Contact | [Server route](app/api/contact/route.ts) forwards form submissions to Telegram. |

## Local development

Install Node.js and npm, then run the following from the repository root.

```sh
npm ci
npm run dev
```

Visit [localhost:3000](http://localhost:3000). To check the TypeScript project and create a production build, use the commands below.

```sh
npx tsc --noEmit
npm run build
```

## Optional contact form

The site can be browsed without Telegram. For message delivery, copy [the environment template](.env.example) to `.env.local` and configure both server variables.

| Variable | Purpose |
| --- | --- |
| `TELEGRAM_BOT_TOKEN` | Authenticates the server with Telegram. |
| `TELEGRAM_CHAT_ID` | Selects the destination chat. |

Keep these values out of Git, browser code and logs. Restart the development server after changing them. If either variable is missing, the endpoint returns HTTP 503. Deployment requires a host that supports Next.js server routes.
