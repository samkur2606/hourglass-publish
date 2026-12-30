# Hourglass — Public Deployment

This public repository hosts approved, built Hourglass PWA assets through GitHub Pages. Application development takes place in the private [hourglass-app](https://github.com/samkur2606/hourglass-app) repository, the single source of truth.

## Environments

- [Production](https://samkur2606.github.io/hourglass-publish/) serves approved builds from the source repository's `main` branch.
- [Test](https://samkur2606.github.io/hourglass-publish/test/) serves feature builds.

GitHub Pages serves the `main` branch of this repository from its root. Production assets occupy the root and Test assets occupy `/test/`. Each environment has its own manifest, entry point and service worker cache. Test and Production are published independently; automatic synchronization is not currently provided.

## Publishing and verification

Authorized GitHub Actions workflows in the source repository install dependencies, validate the application, build it, stage only allowlisted static assets and publish to the corresponding environment. They check source freshness before publishing and verify the live build and source commit afterward. Test builds also expose a release version with the workflow run number.

Do not edit built application assets manually. A failed validation or publishing check must be investigated in the source repository.

## Security

Never publish private source, source maps, credentials, environment files, private data, test fixtures or development-only configuration. GitHub Pages is static public hosting, not a private backend or security boundary.

See [AGENTS.md](AGENTS.md) for repository rules.
