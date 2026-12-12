# StaticForms examples

This pnpm workspace demonstrates the same browser contact form in independent
apps under [apps](apps/). Keep the examples small enough to copy and deploy
one at a time. Use the [framework table](docs/frameworks.md) for ports,
variable names, integration differences and static output settings.

## Develop

Use the [pinned Node version](.nvmrc) (24+) and pnpm 10. From the root run
`pnpm install --frozen-lockfile`, then `pnpm dev:next` or the matching
`dev:<key>` in [package.json](package.json). `pnpm dev` starts all examples.
Each app documents its variable in env.example. Values bundled for browser
use are public. Never put a private secret in an example or commit local
environment files. Mock submissions for checks. Get approval before sending
real messages or deploying.

## Form contract

POST JSON to `https://api.staticforms.dev/submit` with apiKey, name, email,
message, replyTo set to "@" and subject "New Contact Form Submission".
Read values before disabling inputs because disabled fields are omitted
from FormData. Preserve the four states (idle, loading, success and error).
Prevent duplicate submissions while loading, show the API error message
on failure and offer "Send another message" on success. Keep styling and
behavior consistent across frameworks while using their native conventions.

## Verify a change

- Run `node --test tests/examples.test.mjs` for workspace, environment and
  deployment metadata. Run `pnpm lint` for apps with lint scripts and
  `pnpm build` for the workspace. For one app use a filter such as
  `pnpm --filter next-example build`.
- Open the changed app with a placeholder key and intercept the request.
  Check the payload, loading state, failure recovery, success and reset.
  Check the tutorial link in the footer and matching README. Report
  untested frameworks and any environment requirements.
- When adding an app update the [root table](README.md#examples), framework
  table, dev script, [Turbo cache inputs](turbo.json), env.example and
  per-app vercel.json. Keep install filters and deploy-button root
  directories scoped to that app. Check static output paths where applicable.
