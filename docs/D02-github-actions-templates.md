# D02: actions-kit — Reusable GitHub Actions Workflows

**Catalog ID:** D02 | **Size:** S | **Language:** YAML + Shell
**Repo name:** `actions-kit`
**One-liner:** A curated collection of production-ready, reusable GitHub Actions workflows and composite actions for Go, Node.js, Python, Rails, and Docker projects.

---

## Why This Stands Out

- Shows **DevOps expertise** — not just code, but the whole delivery pipeline
- **Reusable composite actions** — proper `action.yml` with inputs/outputs, not copy-paste YAML
- **Matrix builds, caching, artifacts** — demonstrates advanced GH Actions features
- Covers **five language ecosystems** — proves breadth
- Every workflow is **tested with a real example project** in the repo
- Includes a **release automation** action with changelog generation
- Well-documented: each action has its own README section with usage examples

---

## Architecture

```
actions-kit/
├── actions/
│   ├── setup-go/
│   │   └── action.yml          # Composite: install Go + cache modules
│   ├── setup-node/
│   │   └── action.yml          # Composite: install Node + cache npm
│   ├── setup-python/
│   │   └── action.yml          # Composite: install Python + cache pip
│   ├── lint-go/
│   │   └── action.yml          # Composite: run golangci-lint
│   ├── lint-node/
│   │   └── action.yml          # Composite: run eslint + prettier check
│   ├── lint-python/
│   │   └── action.yml          # Composite: run ruff/flake8 + black check
│   ├── docker-build-push/
│   │   └── action.yml          # Composite: build + tag + push to registry
│   └── release/
│       └── action.yml          # Composite: create GH release + changelog
├── workflows/
│   ├── go-ci.yml               # Starter: test, lint, build for Go projects
│   ├── node-ci.yml             # Starter: test, lint, build for Node/TS projects
│   ├── python-ci.yml           # Starter: test, lint for Python projects
│   ├── rails-ci.yml            # Starter: test, lint for Rails projects
│   ├── docker-deploy.yml       # Starter: build, push, deploy Docker image
│   └── release.yml             # Starter: semantic release workflow
├── examples/
│   ├── go-app/                 # Minimal Go app to test go-ci workflow
│   │   ├── main.go
│   │   ├── main_test.go
│   │   └── go.mod
│   ├── node-app/               # Minimal Node app to test node-ci workflow
│   │   ├── src/index.ts
│   │   ├── src/index.test.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── python-app/             # Minimal Python app to test python-ci workflow
│       ├── app.py
│       ├── test_app.py
│       └── requirements.txt
├── .github/
│   └── workflows/
│       ├── test-go-ci.yml      # CI for this repo: tests the Go workflow
│       ├── test-node-ci.yml    # CI for this repo: tests the Node workflow
│       └── test-python-ci.yml  # CI for this repo: tests the Python workflow
├── .gitignore
├── LICENSE
└── README.md
```

---

## Composite Actions (the reusable building blocks)

### setup-go
```yaml
# actions/setup-go/action.yml
inputs:
  go-version:
    description: 'Go version'
    default: '1.22'

# Does: install Go, cache ~/go/pkg/mod based on go.sum hash
```

### setup-node
```yaml
inputs:
  node-version:
    default: '20'

# Does: install Node, cache node_modules based on package-lock.json hash
```

### setup-python
```yaml
inputs:
  python-version:
    default: '3.12'

# Does: install Python, cache pip based on requirements.txt hash
```

### lint-go
```yaml
inputs:
  golangci-lint-version:
    default: 'v1.55'

# Does: install golangci-lint, run with repo's .golangci.yml
```

### lint-node
```yaml
# Does: run eslint, run prettier --check
# Fails if either has issues
```

### lint-python
```yaml
inputs:
  linter:
    default: 'ruff'  # or 'flake8'
  formatter:
    default: 'black'

# Does: run linter, run formatter --check
```

### docker-build-push
```yaml
inputs:
  registry:
    default: 'ghcr.io'
  image-name:
    required: true
  dockerfile:
    default: './Dockerfile'
  push:
    default: 'true'

# Does: docker/login-action, docker/build-push-action with layer caching
# Tags: sha, branch, semver (if tagged)
```

### release
```yaml
inputs:
  draft:
    default: 'false'

# Does: generate changelog from conventional commits since last tag
# Create GitHub Release with changelog body
# Attach any artifacts in ./dist/
```

---

## Starter Workflows

### go-ci.yml
```yaml
# Trigger: push to main, PRs
# Jobs:
#   test:
#     matrix: [go 1.21, 1.22]
#     steps: setup-go → go test ./... -race -cover → upload coverage
#   lint:
#     steps: setup-go → lint-go
#   build:
#     steps: setup-go → go build → upload binary artifact
```

### node-ci.yml
```yaml
# Trigger: push to main, PRs
# Jobs:
#   test:
#     matrix: [node 18, 20]
#     steps: setup-node → npm ci → npm test -- --coverage → upload coverage
#   lint:
#     steps: setup-node → npm ci → lint-node
#   build:
#     steps: setup-node → npm ci → npm run build → upload dist artifact
```

### python-ci.yml
```yaml
# Trigger: push to main, PRs
# Jobs:
#   test:
#     matrix: [python 3.11, 3.12]
#     steps: setup-python → pip install -r requirements.txt → pytest --cov
#   lint:
#     steps: setup-python → lint-python
```

### rails-ci.yml
```yaml
# Trigger: push to main, PRs
# Jobs:
#   test:
#     services: postgres
#     steps: setup ruby → bundle install (cached) → rails db:setup → rspec
#   lint:
#     steps: setup ruby → rubocop
```

### docker-deploy.yml
```yaml
# Trigger: push to main, tags
# Jobs:
#   build-and-push:
#     steps: docker-build-push with ghcr.io
#     if tag: also tag as 'latest' and semver
```

### release.yml
```yaml
# Trigger: push tag v*
# Jobs:
#   release:
#     steps: release action → generate changelog → create GitHub Release
```

---

## Phases

### Phase 1: Composite Actions

**1.1 — Setup actions**
- Create `actions/setup-go/action.yml` with Go install + module caching
- Create `actions/setup-node/action.yml` with Node install + npm caching
- Create `actions/setup-python/action.yml` with Python install + pip caching
- Each must use `runs: composite` with proper `shell: bash` on each step
- Each must support version input with sensible default

**1.2 — Lint actions**
- Create `actions/lint-go/action.yml` — install and run golangci-lint
- Create `actions/lint-node/action.yml` — run eslint + prettier check
- Create `actions/lint-python/action.yml` — run ruff/flake8 + black check
- Each should have clear error output pointing to the failing files

**1.3 — Docker action**
- Create `actions/docker-build-push/action.yml`
- Use `docker/login-action` and `docker/build-push-action`
- Smart tagging: `sha-abc1234`, `branch-main`, `v1.2.3` (from git tag)
- Layer caching with `cache-from` and `cache-to` (gha type)

**1.4 — Release action**
- Create `actions/release/action.yml`
- Generate changelog: parse conventional commits since last tag
- Group by type: Features, Fixes, Other
- Create GitHub Release via `actions/create-release` or gh CLI
- Attach artifacts from `./dist/` if present

### Phase 2: Starter Workflows

**2.1 — Go CI workflow**
- Matrix: Go 1.21, 1.22
- Jobs: test (with race detector + coverage), lint, build
- Use composite actions from Phase 1
- Upload coverage as artifact

**2.2 — Node CI workflow**
- Matrix: Node 18, 20
- Jobs: test (with coverage), lint, build
- Separate lint job so it runs in parallel

**2.3 — Python CI workflow**
- Matrix: Python 3.11, 3.12
- Jobs: test (pytest with coverage), lint
- Install from requirements.txt

**2.4 — Rails CI workflow**
- Service container: PostgreSQL
- Ruby setup with bundler caching
- DB setup → RSpec → Rubocop
- Demonstrate service container pattern

**2.5 — Docker deploy workflow**
- Conditional push: only on main branch or tag
- Build on PR (no push) for validation
- Multi-tag strategy on release tags

**2.6 — Release workflow**
- Trigger on `v*` tag push
- Use release composite action
- Include binary artifacts for Go projects (GOOS/GOARCH matrix)

### Phase 3: Example Apps & Self-Testing

**3.1 — Example apps**
- `examples/go-app/`: main.go with a function + main_test.go
- `examples/node-app/`: index.ts with a function + jest test
- `examples/python-app/`: app.py with a function + pytest test
- Keep minimal — just enough to prove the CI works

**3.2 — Self-testing CI**
- `.github/workflows/test-go-ci.yml`: uses `./actions/setup-go` + runs go-app tests
- `.github/workflows/test-node-ci.yml`: uses `./actions/setup-node` + runs node-app tests
- `.github/workflows/test-python-ci.yml`: uses `./actions/setup-python` + runs python-app tests
- These prove the composite actions work on every push to this repo

### Phase 4: Documentation

**4.1 — README.md**
```
# actions-kit — Reusable GitHub Actions for Your Projects

[badge: CI status]

Curated collection of composite actions and starter workflows.

## What's Included

### Composite Actions (reusable building blocks)
  Table: action name, description, key inputs

### Starter Workflows (copy into your repo)
  Table: workflow name, language, what it does

## Usage

### Using a composite action
  ```yaml
  steps:
    - uses: devaloi/actions-kit/actions/setup-go@main
      with:
        go-version: '1.22'
  ```

### Using a starter workflow
  Copy from workflows/ to your .github/workflows/

## Action Reference
  ### setup-go — inputs, outputs, example
  ### setup-node — inputs, outputs, example
  ... (each action documented)

## Workflow Reference
  ### go-ci — what it does, how to customize
  ### node-ci — what it does, how to customize
  ...

## Customization
  How to override versions, add steps, modify matrix

## License
  MIT
```

**4.2 — Final checks**
- Full posting checklist
- All self-testing CI workflows pass (push to repo and verify)
- No secrets/tokens in any YAML
- Each composite action is self-contained and well-commented
- Conventional commits

---

## Tech Stack

| Component | Choice |
|-----------|--------|
| CI/CD | GitHub Actions |
| Actions syntax | Composite actions (runs: composite) |
| Languages covered | Go, Node.js/TS, Python, Ruby/Rails |
| Container | Docker (buildx, GHCR) |
| Release | Conventional commits + auto changelog |

---

## Commit Plan

1. `feat: scaffold repo structure with example apps`
2. `feat: add setup-go composite action with caching`
3. `feat: add setup-node composite action with caching`
4. `feat: add setup-python composite action with caching`
5. `feat: add lint actions (go, node, python)`
6. `feat: add docker-build-push composite action`
7. `feat: add release composite action with changelog`
8. `feat: add go-ci starter workflow`
9. `feat: add node-ci and python-ci starter workflows`
10. `feat: add rails-ci starter workflow with postgres service`
11. `feat: add docker-deploy and release starter workflows`
12. `ci: add self-testing workflows for all example apps`
13. `docs: add README with full action and workflow reference`
14. `chore: final cleanup and verify all CI green`
