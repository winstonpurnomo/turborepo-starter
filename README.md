# Modern Turborepo Starter

This is a modern Turborepo starter template, using the latest features, community packages, and best practices. You can use this template to quickly get started with [`create-turbo`](https://turborepo.com/docs/reference/create-turbo):

```sh
pnpm dlx create-turbo@latest -e https://github.com/winstonpurnomo/turborepo-starter
```

Afterwards, be sure to copy the `.env.example` files to `.env.local` and fill in the values. In addition, you will need to set the WorkOS Client ID in the [apps/backend/auth.config.ts](apps/backend/convex/auth.config.ts) file.

## Features

* TanStack Start with TanStack Router.
* Authentication with WorkOS AuthKit (hosted).
* Database, API and sync engine with [Convex](https://convex.dev/).
* Styling with [Tailwind CSS](https://tailwindcss.com/) and [BaseCN](https://basecn.dev/).
* Linting and formatting with [Biome](https://biome.dev/).