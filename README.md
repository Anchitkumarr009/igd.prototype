# IG Defence homepage clone

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion. Rebuild of the homepage of https://igdefence.com/.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

- All text and product data: `src/data/site.ts`
- One component per section: `src/components/` (Header, Hero, KeyProducts, CommandPlatform, UseCases, OperationSindoor, ProvenPerformance, Engage, Footer, SectionNavigator)
- Images: `public/images/` (copied from the live site)

## TODO / known gaps
- "Download Product Pack" buttons are stubs (the live site opens a modal form). Search for `TODO`.
- Internal links (`/about-us`, `/products/...`, `/demo`, ...) point to pages that are not part of this clone.
- The mobile/tablet menu was not inspected on the live site; it lists the same links.
- No analytics or tracking scripts are included on purpose (the live site has GTM, GA, Ahrefs and Cloudflare Insights).
- The viewport allows pinch zoom (the live site sets `maximum-scale=1`).
