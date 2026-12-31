# Stephen Jacobs — portfolio

A terminal-themed portfolio built with Next.js, TypeScript and Tailwind CSS. It exports as a static website: no Express API, Postgres, Kubernetes cluster, cloud credentials or runtime server are needed.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Update portfolio content

Projects, technologies, education, work history and certifications are ordinary TypeScript data in `src/data/`.

## Build and deploy

```sh
npm run typecheck
npm run build
```

The build writes the complete static site to `out/`. Preview it locally with a static server (e.g. `npx serve out`), or publish `out/` to any static host. For Netlify, the build command is `npm run build` and publish directory is `out`. A content change simply needs a rebuild.

GitHub Actions type-checks and builds every pull request. A successful build on `main` publishes the static `out/` folder to Netlify; pull requests never deploy. You can also run the workflow manually from `main` to retry a deployment.

### One-time Netlify setup

In GitHub, open **Settings → Secrets and variables → Actions** and set `NETLIFY_AUTH_TOKEN` to a Netlify personal access token. Never commit credentials. On the first successful main build, the workflow creates the named portfolio site in the configured Netlify team if it does not exist, then publishes it. Subsequent builds reuse that site. For an existing site, optionally set `NETLIFY_SITE_ID` to its project ID instead. Keep Netlify's separate Git-triggered builds disabled. Renew the token before it expires.

The old `backend/`, `k8s/`, `terraform/` and Docker files are retained for reference, but are no longer used to build or host the portfolio. This change does **not** destroy or modify existing cloud resources. Review them separately before removing any paid infrastructure.
