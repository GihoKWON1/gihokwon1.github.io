# Development and deployment

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Vite writes the production site to `dist/`. The `.github/workflows/dist.yml` workflow builds that directory and publishes it to GitHub Pages whenever changes are pushed to `main`; it can also be started manually from the Actions tab.

## GitHub Pages settings

In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The workflow uses the `github-pages` environment and the GitHub-provided deployment token; no personal access token or `gh-pages` branch is required.
