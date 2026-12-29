# Stephen Jacobs — portfolio

A terminal-themed portfolio built with Next.js, TypeScript and Tailwind CSS. It exports as a static website: no Express API, Postgres, Kubernetes cluster, cloud credentials or runtime server are needed.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Write a blog post

Add a UTF-8 Markdown file in `content/posts/`. Its filename becomes its URL slug, for example `hello-world.md` becomes `/blog/hello-world/`. Use this frontmatter:

```markdown
---
title: "Hello world"
date: "2026-12-21"
excerpt: "A short description of the post."
category: "Development"
tags: ["TypeScript", "Next.js"]
featured: false
---

Write your post here using Markdown.
```

The date should be quoted in YYYY-MM-DD format. Posts are loaded, sorted, and rendered during the Next.js build. The three existing post summaries were migrated without inventing full articles; replace the "Full article coming soon" text when writing them.

Projects, technologies, education, work history and certifications are ordinary TypeScript data in `src/data/`.

## Build and deploy

```sh
npm run typecheck
npm run build
```

The build writes the complete static site to `out/`, including individual blog-post pages. Preview it locally with a static server (e.g. `npx serve out`), or publish `out/` to any static host. For Netlify, the build command is `npm run build` and publish directory is `out`. A new post or content change simply needs a rebuild.

GitHub Actions type-checks and builds every pull request. A successful build on `main` publishes the static `out/` folder to Netlify; pull requests never deploy. You can also run the workflow manually from `main` to retry a deployment.

### One-time Netlify setup

Create or select an existing Netlify project on the Free plan, without enabling Netlify's separate Git-triggered builds. In GitHub, open **Settings → Secrets and variables → Actions** and set the repository secrets `NETLIFY_AUTH_TOKEN` (a Netlify personal access token) and `NETLIFY_SITE_ID` (the Netlify project ID). Never commit credentials. Once configured, merging a PR into `main` deploys automatically.

The old `backend/`, `k8s/`, `terraform/` and Docker files are retained for reference, but are no longer used to build or host the portfolio. This change does **not** destroy or modify existing cloud resources. Review them separately before removing any paid infrastructure.
