# CI/CD pipeline

GitHub Actions builds and checks every change. Only code that passes every check gets deployed to Vercel.

```
Pull request    ─► Lint · Format · Types · Tests · Build ─┐
(into any branch)  Dependency audit (npm audit, review)  ├─► Vercel preview ─► Lighthouse
                   Secret scan (gitleaks)                ─┤        (URL commented on PR)
                   Snyk Open Source + Snyk Code          ─┘

Merge to dev    ─► same checks (no deploy)
Merge to main   ─► same checks ─► Vercel production ─► Smoke test (HTTP 200)

Also: CodeQL security scan (every PR, dev, main, weekly) · Dependabot update PRs (weekly)
```

## What gets checked, and why

| Check                                                                                                       | Where             | Blocks merge/deploy?                                        |
| ----------------------------------------------------------------------------------------------------------- | ----------------- | ----------------------------------------------------------- |
| Lockfile install (`npm ci`)                                                                                 | quality           | Yes. Fails if `package-lock.json` is missing or out of sync |
| Lint (`npm run lint`)                                                                                       | quality           | Yes                                                         |
| Formatting (`npm run format:check`)                                                                         | quality           | Yes                                                         |
| Type-check (`npm run typecheck`)                                                                            | quality           | Yes, if the script exists                                   |
| Unit tests (`npm run test`)                                                                                 | quality           | Yes, if the script exists                                   |
| Build (`npm run build`)                                                                                     | quality           | Yes                                                         |
| Package signatures/provenance (`npm audit signatures`)                                                      | dependencies      | Yes                                                         |
| Known vulnerabilities in production deps (high or critical)                                                 | dependencies      | Yes                                                         |
| Known vulnerabilities in dev deps                                                                           | dependencies      | No, warning only                                            |
| New vulnerable dependency added in a PR                                                                     | dependencies      | Yes                                                         |
| Secrets committed (API keys, tokens)                                                                        | secrets           | Yes                                                         |
| Snyk Open Source: high/critical vulnerabilities in dependencies                                             | snyk              | Yes                                                         |
| Snyk Code: high-severity issues in your own source (XSS, injection, etc.)                                   | snyk              | Yes                                                         |
| Snyk monitor: snapshot sent to Snyk on every merge so you get emailed about vulnerabilities disclosed later | snyk              | No                                                          |
| Accessibility ≥ 95, best practices ≥ 90                                                                     | lighthouse        | Yes                                                         |
| Performance ≥ 85, SEO ≥ 85                                                                                  | lighthouse        | No, warning only (scores vary between runs)                 |
| Code security issues                                                                                        | CodeQL            | Shows in Security tab; can be made required                 |
| Production returns HTTP 200                                                                                 | deploy-production | Fails the run so you notice                                 |

The SEO `is-crawlable` audit is switched off because Vercel marks preview deployments `noindex` on purpose.

## One-time setup

### 1. Add the files to the repo

Copy everything in this bundle into the root of your website repo:

```
.github/workflows/ci.yml
.github/workflows/codeql.yml
.github/dependabot.yml
lighthouserc.json
vercel.json      ← merge into your existing one if you already have it
.nvmrc           ← Node 24; change it if your site needs another version
docs/CI-CD.md
```

### 2. Make sure package.json has the required scripts

`lint`, `format:check` and `build` are required. The pipeline fails until they exist, so a check can't be skipped by accident. `typecheck` and `test` run if they exist. Example (adjust `build` for your framework):

```json
"scripts": {
  "build": "next build",
  "lint": "eslint .",
  "format": "prettier --write .",
  "format:check": "prettier --check .",
  "typecheck": "tsc --noEmit"
}
```

If you don't have tests yet, leave `test` out. Don't use npm's default `"test": "echo \"Error: no test specified\" && exit 1"`, because it always fails.

If Prettier/ESLint aren't installed yet: `npm i -D prettier eslint`, then `npx eslint --init`.

Commit `package-lock.json`, and make sure `.vercel` is in `.gitignore`.

### 3. Connect Vercel

1. In the project folder run `npx vercel link` and pick (or create) the project. This creates `.vercel/project.json` containing `orgId` and `projectId`.
2. Create a token: Vercel → Account Settings → Tokens → Create (scope: your account).
3. GitHub repo → Settings → Secrets and variables → Actions → New repository secret, add:
   - `VERCEL_TOKEN`: the token
   - `VERCEL_ORG_ID`: `orgId` from `.vercel/project.json`
   - `VERCEL_PROJECT_ID`: `projectId` from `.vercel/project.json`
4. Vercel → Project → Settings → Deployment Protection: Lighthouse has to be able to reach preview URLs, so turn off Vercel Authentication for previews. Nothing on a public portfolio site needs hiding. If you'd rather keep previews private, delete the `lighthouse` job.

`vercel.json` turns off Vercel's own auto-deploy on every push. Without that you'd get two deployments per push, and Vercel's copy would skip the checks.

### 4. Connect Snyk

1. Sign up or log in at [snyk.io](https://snyk.io) (the free plan is fine, and you can sign in with GitHub).
2. Snyk → Settings → Snyk Code → turn it on. It's off by default, and the `snyk code test` step fails until it's enabled.
3. Get your API token: Snyk → click your name (bottom left) → Account settings → Auth Token → copy it. (For something longer-lived you can use a service account token instead: Settings → Service accounts.)
4. GitHub repo → Settings → Secrets and variables → Actions → add `SNYK_TOKEN`.
5. Optional: install the Snyk extension in VS Code to see the same findings while you code.

**Free-plan limits:** Snyk counts tests per product per month. On the free plan that's about 200 Open Source and 100 Code tests for private repos, and public repos don't count towards the limit. Each push to a PR uses one of each. If you push a lot to a private repo, you may reach the Code limit near the end of the month.

**Ignoring a false positive:** for a dependency issue, run `npx snyk ignore --id=<SNYK-ID> --reason="..." --expiry=YYYY-MM-DD` and commit the `.snyk` file it creates. Snyk Code findings are ignored in the Snyk web app.

### 5. Protect main and dev (this makes the checks a real gate)

The workflows run on every pull request, but only a ruleset stops a failing PR from being merged.

GitHub repo → Settings → Rules → Rulesets → New branch ruleset, targets `main` and `dev`:

- ✅ Require a pull request before merging (approvals: 0 is fine solo)
- ✅ Require status checks to pass. Add: `Lint, test & build`, `Dependency audit`, `Secret scan`, `Snyk scan`, `Lighthouse (performance & accessibility)`, `CodeQL analysis`
- ✅ Block force pushes
- ✅ Restrict deletions

(Status checks only appear in the picker after they've run once, so open a test PR first.)

### 6. Turn on GitHub's built-in security

Settings → Advanced Security (or "Code security"):

- Dependabot alerts → On
- Secret scanning + Push protection → On (blocks a push that contains a secret before it even reaches GitHub)

Settings → Actions → General → Workflow permissions → Read repository contents (the workflows request extra permissions only where needed).

### Private repo?

CodeQL, the dependency-review step, and uploading Snyk results to the GitHub Security tab all need GitHub Advanced Security on private repos. The Snyk upload already switches itself off for private repos. The Snyk scans still run and block, and their reports are saved as a `snyk-reports` artifact on each run. If your repo is private on a free/Pro plan, either:

- delete `.github/workflows/codeql.yml` and the "Review dependency changes in this PR" step, or
- make the repo public. A portfolio site's code is usually fine to show, and it can double as a portfolio piece.

Snyk, npm audit, Dependabot, gitleaks and everything else keep working on private repos.

## Day-to-day workflow

1. `git checkout -b my-change` → commit → push → open a PR into `dev`.
2. The checks run, and a preview URL gets posted on the PR. Click it and look.
3. When everything is green, merge into `dev`. The checks run again on `dev`.
4. When `dev` is ready to go live, open a PR from `dev` into `main`. It's checked once more, and merging deploys production automatically.
5. On Mondays, merge Dependabot's update PRs if they pass. (Dependabot opens them against `main`.)

Run the same checks locally before pushing:

```bash
npm ci && npm run lint && npm run format:check && npm run build && npm audit --omit=dev --audit-level=high
npx snyk auth            # once
npx snyk test --severity-threshold=high && npx snyk code test --severity-threshold=high
```

## Troubleshooting

- **"Missing npm scripts":** add the scripts from step 2.
- **`npm ci` fails:** run `npm install` locally and commit the updated `package-lock.json`.
- **Gitleaks flags something that isn't a secret:** add a `.gitleaksignore` with the fingerprint from the log.
- **Lighthouse fails on accessibility:** open the report link in the job log; it lists each failing element (usually colour contrast, missing alt text or missing labels).
- **Snyk says "Snyk Code is not enabled":** turn it on in Snyk → Settings → Snyk Code (setup step 4).
- **Snyk says "Authentication failed" / 401:** the `SNYK_TOKEN` secret is missing or expired.
- **Snyk says "Test limit reached":** you've used the free plan's monthly tests. Wait for the reset, make the repo public, or temporarily set the Snyk scan check as not required.
- **Deploy step says "Project not found":** re-check `VERCEL_ORG_ID` / `VERCEL_PROJECT_ID`.
