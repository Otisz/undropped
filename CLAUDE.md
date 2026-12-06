## Commands

Run every command in the compose service: `docker compose run --rm --no-deps -T bun bun run <script>`. `check` runs typecheck, lint and tests (also run by the pre-commit hook and CI (Continuous Integration)). Dev server: `docker compose up bun`.

## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues on Otisz/undropped, using the `gh` CLI. Read one with `gh issue view <n> --json number,title,body,labels,comments`. See `docs/agents/issue-tracker.md`.

After committing an issue's work to `main`, push and close the issue with a comment naming the commit.

### Triage labels

Uses the default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
