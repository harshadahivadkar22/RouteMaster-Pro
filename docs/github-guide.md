# GitHub Guide & Contribution Workflow

This document outlines the standard procedures for reviewing, managing, and contributing to the **RouteMaster Pro** repository.

## Branching Strategy

We adhere to a standard Git Flow branching model.
- **`main`**: Represents the highly-stable, production-ready release. Never push directly to `main`.
- **`develop`**: The primary integration branch for ongoing work.
- **`feature/<name>`**: Used for building new features (e.g., `feature/user-dashboard`). Branch these off `develop`.
- **`hotfix/<name>`**: Used for emergency production fixes. Branch these off `main`.

## Commit Message Convention

RouteMaster Pro enforces **Conventional Commits** to keep the Git history readable and to automate changelog generation.
- `feat:` A new feature
- `fix:` A bug fix
- `docs:` Documentation only changes
- `style:` Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
- `refactor:` A code change that neither fixes a bug nor adds a feature
- `perf:` A code change that improves performance

**Example:**
`feat(router): implement nested routing for dashboard layout`

## Pull Request Process

1. Ensure your branch is strictly up-to-date with `develop`.
2. Verify your code successfully compiles (`npm run build`).
3. Ensure no new `console.log` statements are left behind.
4. Push to your branch and open a PR targeting `develop`.
5. Require at least one approving review before merging.
