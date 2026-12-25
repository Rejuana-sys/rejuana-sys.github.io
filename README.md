# Rejuana Afrin — Portfolio

An academic portfolio in computer science and information security.

## Run locally

Requires Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Production static export: `npm run build` (output: `out/`).

## GitHub Pages

This repository is configured for the root user site at https://rejuana-sys.github.io/.
Use the repository name `rejuana-sys.github.io`, default branch `main`, and Settings → Pages → Source → GitHub Actions. Run the included Deploy portfolio to GitHub Pages workflow from the Actions tab after enabling Pages.

Before publishing, review all PDFs in `public/documents` for private contact details, credentials or third-party information that should not be publicly disclosed.

## Attribution

Adapted from [Magic Portfolio by Once UI](https://github.com/once-ui-system/magic-portfolio), created by Lorant One and the Once UI team, licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The layout, navigation, theme, copy, project content, and hosting configuration have been customized. Original template license retained in LICENSE. See also the site’s credits at `/credits.html`.
