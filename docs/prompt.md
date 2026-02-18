# Build actions-kit — Reusable GitHub Actions

You are building a **portfolio project** for a Senior AI Engineer's public GitHub. It must be impressive, clean, and production-grade. Read these docs before writing any code:

1. **`docs/D02-github-actions-templates.md`** — Complete project spec: architecture, phases, composite actions, starter workflows, commit plan. This is your primary blueprint. Follow it phase by phase.
2. **`docs/github-portfolio.md`** — Portfolio goals and Definition of Done (Level 1 + Level 2). Understand the quality bar.
3. **`docs/github-portfolio-checklist.md`** — Pre-publish checklist. Every item must pass before you're done.

---

## Instructions

### Read first, build second
Read all three docs completely before writing a single file. Understand the composite action pattern, the starter workflows, the self-testing strategy, and the quality expectations.

### Follow the phases in order
The project spec has 4 phases. Do them in order:
1. **Composite Actions** — setup actions (Go, Node, Python) with caching, lint actions, docker-build-push action, release action with changelog generation
2. **Starter Workflows** — Go CI (matrix), Node CI, Python CI, Rails CI (with postgres service), Docker deploy, Release workflow
3. **Example Apps & Self-Testing** — minimal Go/Node/Python apps, CI workflows that test the composite actions against the example apps
4. **Documentation** — README with full action reference, workflow reference, usage examples, customization guide

### Use subagents
Use subagents to parallelize where it makes sense:
- One subagent per language ecosystem (Go actions+workflow, Node actions+workflow, Python actions+workflow)
- A separate subagent for Docker and Release actions+workflows
- One subagent for all example apps
- A dedicated subagent for the self-testing CI workflows
- A dedicated subagent for README

### Commit frequently
Follow the commit plan in the spec. Use **conventional commits** (`feat:`, `docs:`, `ci:`, `chore:`). Each commit should be a logical unit. Do NOT accumulate a massive uncommitted diff.

### Quality non-negotiables
- **Composite actions, not copy-paste.** Every reusable piece is a proper `action.yml` with `runs: composite`, typed inputs with defaults, and clear descriptions. This is the whole differentiator.
- **Every step has `shell: bash`.** Required for composite actions. Don't forget this.
- **Caching works.** Each setup action must cache dependencies using the right hash key (go.sum, package-lock.json, requirements.txt). Verify the cache key patterns are correct.
- **Matrix builds.** Go CI tests on 1.21 + 1.22. Node CI tests on 18 + 20. Python CI tests on 3.11 + 3.12. This shows awareness of multi-version support.
- **Self-testing.** The `.github/workflows/test-*.yml` files must actually use the composite actions from this repo (via `./actions/setup-go` etc.) and run the example app tests. The repo tests itself.
- **Rails CI uses a service container.** The postgres service container pattern is specifically called out in the spec — include it.
- **Example apps are minimal but real.** Each has a function + a test. Just enough to prove the CI works. Don't over-engineer them.
- **No secrets in YAML.** Use `${{ secrets.GITHUB_TOKEN }}` patterns, never actual values.

### Final verification
Before you consider the project done:
1. All YAML files are valid (use a YAML linter or `yamllint`)
2. Each composite action has proper `name`, `description`, `inputs`, `runs` sections
3. Each starter workflow references the composite actions correctly
4. Example apps compile/run/test locally
5. Walk through `docs/github-portfolio-checklist.md` item by item
6. README clearly shows how to use each action and each workflow
7. Review git log — does the commit history tell a coherent story?

### What NOT to do
- Don't just write monolithic workflow files. The point is reusable composite actions.
- Don't forget `shell: bash` on composite action steps.
- Don't use real secrets or tokens anywhere in the YAML.
- Don't over-engineer the example apps. Minimal is the goal.
- Don't leave `# TODO` comments anywhere.
- Don't skip the self-testing CI — it's what makes this project stand out.
- Don't commit `.DS_Store` or any generated files.

---

## GitHub Username

The GitHub username is **devaloi**. All action `uses:` references should use `devaloi/actions-kit/...`. All repo URLs should use `github.com/devaloi/actions-kit`. Do not guess or use any other username.

## Start

Read the three docs. Then begin Phase 1 from `docs/D02-github-actions-templates.md`.

---

## Current Status (Updated: 2026-02-17)

### Completed
- **Phase 1: Composite Actions** ✅
  - `actions/setup-go/action.yml` — Go install + module caching
  - `actions/setup-node/action.yml` — Node install + npm caching
  - `actions/setup-python/action.yml` — Python install + pip caching
  - `actions/lint-go/action.yml` — golangci-lint
  - `actions/lint-node/action.yml` — eslint + prettier
  - `actions/lint-python/action.yml` — ruff + black
  - `actions/docker-build-push/action.yml` — Docker build/push with tagging
  - `actions/release/action.yml` — Changelog generation + GitHub release

- **Phase 2: Starter Workflows** ✅
  - `workflows/go-ci.yml` — Matrix Go 1.21/1.22, test/lint/build jobs
  - `workflows/node-ci.yml` — Matrix Node 18/20, test/lint/build jobs
  - `workflows/python-ci.yml` — Matrix Python 3.11/3.12, test/lint jobs
  - `workflows/rails-ci.yml` — Postgres service container, RSpec, Rubocop
  - `workflows/docker-deploy.yml` — Build/push to GHCR
  - `workflows/release.yml` — Tag-triggered release workflow

- **Phase 3.1: Example Apps** ✅
  - `examples/go-app/` — main.go + main_test.go (tests pass)
  - `examples/node-app/` — TypeScript src/index.ts + jest tests (tests pass)
  - `examples/python-app/` — app.py + pytest tests (tests pass)

### Skipped (Per User Request)
- **Phase 3.2: Self-Testing CI** ⏭️
  - User requested NO `.github/workflows/` — no CI should run on GitHub account
  - The `workflows/` folder contains templates for users to copy, not live CI

### Remaining
- **Phase 4: Documentation** ✅
  - [x] README.md with action reference, workflow reference, usage examples

### Other Notes
- Ratelimit project CI disabled (renamed `ci.yml` → `ci.yml.disabled`)
- All example app tests verified locally (Go, Node, Python all pass)
- No secrets/tokens in YAML files
- All composite actions have `shell: bash` on steps
- All YAML files validated
