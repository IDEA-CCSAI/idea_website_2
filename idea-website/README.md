# Idea Website

A website built with [Payload CMS](https://payloadcms.com) and Next.js, using MongoDB for storage.

## Getting started

1. Copy `.env.example` to `.env` and fill in `DATABASE_URL`, `PAYLOAD_SECRET`, etc.
2. Install dependencies: `pnpm install` (or `npm install`)
3. Start the dev server: `pnpm dev`
4. Open `http://localhost:3000/admin` to create the first admin user.

## Club events

Run `npm run seed:events` to import the five listings and posters from IDEA Website 1. The import skips events already present with the same slug.

Sign in at `/admin` to go straight to Events. Select **Create New** to add an event or click an existing event name to edit it. The date and poster are optional. A future date puts the event on the homepage automatically. For an undated past event, open **Repeating and archived events** and select **Move to past events**. Open **Optional event page** to add a full description, photos, or links, then turn on **Give this event its own page** to publish the page.

MongoDB stores the event and media records. Payload saves local uploads in `public/media`. Deployments use the connected Vercel Blob store when `BLOB_READ_WRITE_TOKEN` is set.

Use **Blog posts** to write and publish entries to `/blog`. To remove an upload, open it in **Media library** and select **Delete** from its menu.

## Useful scripts

- `pnpm dev` – start the dev server
- `pnpm build` / `pnpm start` – production build and serve
- `pnpm generate:types` – regenerate `src/payload-types.ts` after changing collections
- `pnpm generate:importmap` – regenerate the admin import map after adding custom admin components
- `pnpm lint` – run ESLint
- `pnpm test` – run integration and e2e tests

Site name and default description live in `src/utilities/siteConfig.ts`.
