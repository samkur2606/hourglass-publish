# Hourglass publishing repository rules

This public repository contains only explicitly approved, built Hourglass PWA assets. The private source repository, [`hourglass-app`](https://github.com/samkur2606/hourglass-app), is the single source of truth for application development.

- Accept deployment changes only from the authorized publishing workflow in `hourglass-app`.
- Use an explicit allowlist of built files; never copy the source repository wholesale.
- Never commit source code, source maps, environment files, credentials, tokens, private data, catalogs, test fixtures or development-only configuration.
- Production is served from the repository root. Test builds belong under `/test/` and must remain clearly separated.
- Keep `main` as the stable deployment branch. Do not add application functionality here.
- Verify the deployed build, expected version and source commit after publishing.
- All repository documentation, commit messages and GitHub communication must be in English.

General AI rules remain in the [Global AI Instructions](https://app.notion.com/p/42507abf547681b7b343c100e6722455).
