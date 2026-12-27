# Om Bhatkule · Portfolio

[Live portfolio](https://om-bhatkule.energeticgiraffe1024.chatgpt.site/)

Data analysis and machine learning case studies covering CommerceIQ, personalized healthcare and customer behavior. Built with Next.js, React and TypeScript.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Visit http://localhost:3000. The contact form uses the live FormSubmit recipient even during development. Avoid submitting test messages unintentionally.

## Build and check

```sh
npm run build
node test-worker.mjs
```

The build exports static pages to `out/` and assembles a Cloudflare Worker and client assets in `dist/`. The test checks analytics counters using an in-memory SQLite database. Static previews do not run the analytics endpoint.

## Content and hosting

- Edit projects and skills in `app/data.ts`. Update the route list in `build-worker.mjs` when adding case studies.
- Screenshots, portrait and résumé are in `public/`.
- The Worker records aggregate counts in Cloudflare D1 using the `DB` binding and migrations in `drizzle/`.
- ChatGPT Sites handles production deployment separately. Pushing here does not publish changes.

Before reusing this project, replace the personal assets, contact settings and Sites project configuration.
