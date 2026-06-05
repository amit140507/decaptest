This is a [Next.js](https://nextjs.org) site configured with [Decap CMS](https://decapcms.org/) for Git-backed content editing and Cloudflare Pages static deployment.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the site. The CMS is available at [http://localhost:3000/admin/](http://localhost:3000/admin/).

The home page content lives in `content/pages/home.json` and is editable through Decap CMS.

## Decap CMS Setup

The CMS backend is configured in `public/admin/config.yml`:

```yaml
backend:
  name: github
  repo: amit140507/decaptest
  branch: main
```

For production login, configure a GitHub OAuth flow for Decap CMS. Cloudflare Pages does not provide Netlify Identity, so use a Decap-compatible GitHub OAuth provider or add a Cloudflare Pages Function that proxies GitHub OAuth, then add its endpoint to the backend config if needed.

## Cloudflare Pages

Use these Cloudflare Pages settings:

```text
Build command: npm run build
Build output directory: out
```

`next.config.ts` uses `output: "export"` so `next build` generates a static `out` folder for Cloudflare Pages.

## Deploy

Push the repository to GitHub, connect it to Cloudflare Pages, and deploy with the settings above.
