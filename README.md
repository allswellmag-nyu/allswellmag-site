# All's Well

A beauty and wellness interview magazine site. Single-page app built with Vite, React,
React Router, and Tailwind CSS. Pages live in `src/pages/`; routes are declared in `src/App.tsx`.

Interviews, e-board members, the big photo on each page, and the text on the Home and About pages
and the "Our Work" section are edited by the e-board in **Sanity Studio**
(https://allswell.sanity.studio). The site reads published content from Sanity's public
CDN in the browser (`src/lib/sanity.ts`), so content changes never need a redeploy.

## Development

```sh
cp .env.example .env   # then fill in VITE_SANITY_PROJECT_ID
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # production build to dist/
npm run preview    # serve the built dist/ locally
npm run typecheck
```

## Sanity Studio (`studio/`)

The Studio is its own package. Content types are in `studio/schemaTypes/`.

```sh
cd studio
npm install
npx sanity login
npm run dev        # local Studio at http://localhost:3333
npm run deploy     # publish to https://allswell.sanity.studio
npm run export     # download a backup of all content + images to studio/backups/
```

## Deploying

`dist/` is plain static files and can be hosted anywhere (Vercel, Netlify, Cloudflare Pages,
S3). Because routing is client-side, the host must serve `index.html` for unknown paths
(SPA fallback) so deep links like `/about` work on refresh.

Set `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET` in the host's environment variables,
and add the site's URL as a Sanity CORS origin (`npx sanity cors add <url> --no-credentials`
from `studio/`), or the browser will be blocked from reading content.
