# Hourglass — Public Deployment

This public repository hosts approved, built assets for the Hourglass PWA through GitHub Pages. It is a deployment target, not a development repository.

## Repository relationship

- Private source: [`samkur2606/hourglass-app`](https://github.com/samkur2606/hourglass-app)
- Public deployment: this repository

The private source repository remains the single source of truth. Future publishing will be performed by an automated GitHub Actions workflow in `hourglass-app` using an explicitly scoped credential and an allowlist of built assets.

## Environments

- Production: [https://samkur2606.github.io/hourglass-publish/](https://samkur2606.github.io/hourglass-publish/)
- Test: [https://samkur2606.github.io/hourglass-publish/test/](https://samkur2606.github.io/hourglass-publish/test/)

Production will contain the approved build from `hourglass-app/main`. Test will contain the active feature build. When no active feature pull request exists, the future workflow should synchronize Test with the verified Production build.

This repository currently contains no application build. Until the first approved deployment, the Pages URLs may show an empty or documentation-only repository response; no placeholder application has been added.

## GitHub Pages

Pages is configured to deploy from the `main` branch and the repository root (`/`). The root is reserved for Production assets. The `/test/` directory is reserved for a future Test build.

## Publishing and verification

The future workflow will build and validate the private source, stage only explicitly approved static assets, publish Production or Test, and verify the live response including the expected build version and source commit. Production and Test synchronization must report conflicts or failed checks rather than bypassing them.

## Security restrictions

This repository is public. Never publish private source, environment files, secrets, GitHub tokens, private catalogs, test data, source maps containing private source, or development-only configuration. GitHub Pages is static hosting; it is not a private backend or security boundary.

See [`AGENTS.md`](AGENTS.md) for the repository-specific publishing rules.
