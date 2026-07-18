# Repository instructions

This repository is a controlled demo fixture for comparing two Codex workflows from the same starting point.

## Working agreements

- Read `docs/PRODUCT-BRIEF.md` before changing product behavior.
- Preserve the existing page layout and visual language; the experiment concerns behavior and engineering process, not a redesign.
- Keep domain behavior independent from presentation where practical.
- Test observable behavior through public interfaces.
- Do not add a backend, database, authentication, external API, or state-management dependency unless the user explicitly expands the scope.
- Do not read files ignored by Git when performing the baseline or Skills experiment.

## Validation

Run these commands before declaring implementation complete:

```bash
npm test
npm run typecheck
npm run build
```

## Agent skills

### Issue tracker

Issues and PRDs live in this repository's GitHub Issues. See `docs/agents/issue-tracker.md`.

### Domain docs

This repository uses a single-context layout with root `CONTEXT.md` and `docs/adr/`. See `docs/agents/domain.md`.
