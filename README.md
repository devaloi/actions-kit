# actions-kit

[![CI](https://github.com/devaloi/actions-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/devaloi/actions-kit/actions/workflows/ci.yml)

A curated collection of production-ready, reusable GitHub Actions composite actions and starter workflows for Go, Node.js, Python, Rails, and Docker projects.

## Why This Project?

- **Composite actions, not copy-paste** — Properly structured `action.yml` files with typed inputs, defaults, and caching
- **Multi-language coverage** — Go, Node.js, Python, Ruby/Rails, and Docker
- **Matrix builds and caching** — Demonstrates advanced GitHub Actions patterns
- **Ready to use** — Copy a starter workflow, point to the actions, done

## What's Included

### Composite Actions

| Action | Description | Key Inputs |
|--------|-------------|------------|
| [setup-go](actions/setup-go) | Install Go + cache modules | `go-version` (default: `1.22`) |
| [setup-node](actions/setup-node) | Install Node.js + cache npm | `node-version` (default: `20`) |
| [setup-python](actions/setup-python) | Install Python + cache pip | `python-version` (default: `3.12`) |
| [lint-go](actions/lint-go) | Run golangci-lint | `golangci-lint-version` (default: `v1.55.2`) |
| [lint-node](actions/lint-node) | Run ESLint + Prettier check | `working-directory` |
| [lint-python](actions/lint-python) | Run Ruff + Black check | `linter`, `formatter` |
| [docker-build-push](actions/docker-build-push) | Build + push with smart tagging | `image-name`, `registry`, `push` |
| [release](actions/release) | Generate changelog + GitHub release | `token`, `draft` |

### Starter Workflows

| Workflow | Language | Jobs |
|----------|----------|------|
| [go-ci.yml](workflows/go-ci.yml) | Go | test (matrix 1.21/1.22), lint, build |
| [node-ci.yml](workflows/node-ci.yml) | Node.js | test (matrix 18/20), lint, build |
| [python-ci.yml](workflows/python-ci.yml) | Python | test (matrix 3.11/3.12), lint |
| [rails-ci.yml](workflows/rails-ci.yml) | Ruby/Rails | test (with Postgres), lint |
| [docker-deploy.yml](workflows/docker-deploy.yml) | Docker | build-and-push to GHCR |
| [release.yml](workflows/release.yml) | Any | changelog generation + GitHub Release |

---

## Usage

### Using a Composite Action

Reference actions directly from this repo:

```yaml
steps:
  - uses: actions/checkout@v4

  - name: Setup Go
    uses: devaloi/actions-kit/actions/setup-go@main
    with:
      go-version: '1.22'

  - name: Run tests
    run: go test ./...
```

### Using a Starter Workflow

1. Copy the workflow file from `workflows/` to your repo's `.github/workflows/`
2. Customize as needed (version matrix, branches, etc.)
3. Push and watch CI run

---

## Action Reference

### setup-go

Sets up Go environment with module caching.

```yaml
- uses: devaloi/actions-kit/actions/setup-go@main
  with:
    go-version: '1.22'        # Optional, default: 1.22
    working-directory: '.'    # Optional, directory with go.mod
```

### setup-node

Sets up Node.js with npm caching and installs dependencies.

```yaml
- uses: devaloi/actions-kit/actions/setup-node@main
  with:
    node-version: '20'        # Optional, default: 20
    working-directory: '.'    # Optional, directory with package.json
```

### setup-python

Sets up Python with pip caching and installs requirements.

```yaml
- uses: devaloi/actions-kit/actions/setup-python@main
  with:
    python-version: '3.12'    # Optional, default: 3.12
    working-directory: '.'    # Optional, directory with requirements.txt
```

### lint-go

Runs golangci-lint on Go code.

```yaml
- uses: devaloi/actions-kit/actions/lint-go@main
  with:
    golangci-lint-version: 'v1.55.2'  # Optional
    working-directory: '.'             # Optional
```

### lint-node

Runs ESLint and Prettier check.

```yaml
- uses: devaloi/actions-kit/actions/setup-node@main  # Install deps first

- uses: devaloi/actions-kit/actions/lint-node@main
  with:
    working-directory: '.'    # Optional
```

### lint-python

Runs Ruff linter and Black formatter check.

```yaml
- uses: devaloi/actions-kit/actions/lint-python@main
  with:
    working-directory: '.'    # Optional
    linter: 'ruff'            # Optional, default: ruff
    formatter: 'black'        # Optional, default: black
```

### docker-build-push

Builds and pushes Docker images with automatic tagging (SHA, branch, semver).

```yaml
- uses: devaloi/actions-kit/actions/docker-build-push@main
  with:
    registry: 'ghcr.io'                       # Optional, default: ghcr.io
    image-name: '${{ github.repository }}'    # Required
    username: '${{ github.actor }}'           # Required
    password: '${{ secrets.GITHUB_TOKEN }}'   # Required
    dockerfile: './Dockerfile'                # Optional
    context: '.'                              # Optional
    push: 'true'                              # Optional, set false for PRs
```

**Outputs:**
- `image`: Full image name with tags
- `digest`: Image digest

### release

Generates changelog from conventional commits and creates a GitHub Release.

```yaml
- uses: devaloi/actions-kit/actions/release@main
  with:
    token: '${{ secrets.GITHUB_TOKEN }}'    # Required
    draft: 'false'                          # Optional
```

**Outputs:**
- `release-url`: URL of the created release
- `changelog`: Generated changelog content

---

## Workflow Reference

### go-ci.yml

Full CI pipeline for Go projects:
- **test**: Matrix build (Go 1.21 + 1.22), race detector, coverage
- **lint**: golangci-lint via `lint-go` action
- **build**: Compiles binary, uploads as artifact

### node-ci.yml

Full CI pipeline for Node.js/TypeScript projects:
- **test**: Matrix build (Node 18 + 20), coverage
- **lint**: ESLint + Prettier via `lint-node` action
- **build**: Runs `npm run build`, uploads dist/

### python-ci.yml

CI pipeline for Python projects:
- **test**: Matrix build (Python 3.11 + 3.12), pytest with coverage
- **lint**: Ruff + Black via `lint-python` action

### rails-ci.yml

CI pipeline for Rails projects with database testing:
- **test**: Postgres service container, Rails db:setup, RSpec
- **lint**: RuboCop

The Postgres service container pattern:

```yaml
services:
  postgres:
    image: postgres:15
    env:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: test_db
    ports:
      - "5432:5432"
    options: >-
      --health-cmd pg_isready
      --health-interval 10s
      --health-timeout 5s
      --health-retries 5
```

### docker-deploy.yml

Docker build and push workflow:
- Triggers on push to main or version tags
- Pushes to GitHub Container Registry (ghcr.io)
- Smart tagging: SHA, branch, semver

### release.yml

Automated release workflow:
- Triggers on `v*` tags
- Generates changelog from conventional commits
- Creates GitHub Release with changelog body

---

## Customization

### Changing Version Matrix

Edit the `matrix` in any workflow:

```yaml
strategy:
  matrix:
    go-version: ["1.21", "1.22", "1.23"]  # Add versions
```

### Adding Steps

Insert steps between setup and existing steps:

```yaml
- uses: devaloi/actions-kit/actions/setup-node@main

- name: My custom step
  run: echo "Custom logic here"

- name: Run tests
  run: npm test
```

### Using Different Branches

Change `@main` to a specific tag or branch:

```yaml
uses: devaloi/actions-kit/actions/setup-go@v1.0.0
```

---

## Example Apps

The `examples/` directory contains minimal apps used to validate the actions:

- `examples/go-app/` — Go function + test
- `examples/node-app/` — TypeScript function + Jest test
- `examples/python-app/` — Python function + pytest test

These prove the composite actions work correctly.

---

## License

MIT
