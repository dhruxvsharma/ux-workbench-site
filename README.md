# Workbench marketing website

A new Next.js / React / TypeScript project for UX interview practice. “workbench” is a provisional name. Includes Home, an interactive scripted Demo, three sample lessons, and searchable Support. All examples are illustrative; there is no product backend or real AI connection in this marketing repository.

## Run

Requires Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. For a production static export, run `npm run build`; `out/` can be served by a static host. `npm run typecheck` checks TypeScript. Webpack is selected because Turbopack's CSS subprocess failed on this Windows environment. The build also normalises a demonstrated Windows path issue in Next.js's exported segment files; it is a no-op when correctly named files already exist.

## Before launch

- Choose the final brand name. Current wordmark: `src/components/site.tsx`; metadata: `src/app/layout.tsx`.
- Set `NEXT_PUBLIC_PRODUCT_URL` at build time to send primary practice actions to the live product. Without it they open `/demo/`.
- Supply the account/billing support destination before treating Support as production product support.
- Replace illustrative product examples with approved screens when available. Do not remove the demo disclosure unless a live integration is implemented.

The site uses locally hosted DM Sans and Newsreader, original SVG foliage shadows, CSS paper materials, compact draggable folders, five interactive motion studies, and Motion. No remote stock assets, customer claims or testimonials are included. `DESIGN.md`, `PRODUCT.md` and `BUILD-SPEC.md` document the design and product constraints.
