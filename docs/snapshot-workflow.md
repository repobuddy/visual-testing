# Snapshot workflow

This page is about the baselines of this repository.
For how to configure and use the packages, see the [documentation website](https://repobuddy.github.io/visual-testing/).
The website itself is built and previewed by separate workflows, see [Website](website.md).

Baseline snapshots live in `__vis__/<platform>/**/__baselines__/` folders.
Linux baselines are `linux/`, Windows baselines are `win32/`.
CI renders both, so a change can need a snapshot update on each platform.

There are three ways to update baselines.

## A. Automatic, on every pull request

1. The `pull-request` workflow runs `pnpm verify:ci` on Ubuntu and Windows, on the two latest LTS Node versions.
   `verify:ci` runs the `coverage:u` and `testcase:u` tasks, which write baselines instead of failing on a diff.
2. `dorny/paths-filter` checks whether any baseline changed.
3. On the `lts/*` legs, [`repobuddy/vis-bot`](https://github.com/repobuddy/vis-bot) opens a snapshot pull request into the pull request's own branch.
   There is one per platform, named `vis-bot/update-snapshot/<branch>-<os>-lts-latest`.
4. Review the new renders, then merge the snapshot pull request into your branch.

No snapshot pull request is opened when the branch is behind `main`, because the run would only recreate baselines that `main` already has. Update the branch and re-run.
The `close-snapshot-prs` workflow closes a branch's snapshot pull requests, and deletes their branches, when the branch's own pull request closes or merges.

Snapshot pull requests target a feature branch, not `main`, so the `all-checks` ruleset does not apply to them.
They are opened with `github.token`, which does not trigger workflows, so they do not start another verify run.

## B. Renovate and Dependabot pull requests

These can merge themselves, so a render change must not pass unreviewed.
When a branch named `renovate*` or `dependabot*` changes any baseline, the workflow:

- uploads the changed baselines as a `changed-baselines-*` artifact,
- fails the check and points to the artifact. No snapshot pull request is opened for these branches.

Review the render, then either commit the artifact's baselines to the branch or fix the regression.
Renovate is set to rebase whenever its branch falls behind `main`, which avoids false render changes.

## C. Manual

- Locally, run `pnpm test:u` to update your own baselines. Run it again after switching branches.
- Run the `update-snapshot` workflow to commit new baselines straight to a pull request's branch. See [below](#the-update-snapshot-workflow).
- Run the `pull-request` workflow (`workflow_dispatch`) with a `pr_number` to re-run verification for an existing pull request.

### The update-snapshot workflow

Start it in one of two ways:

- Comment `/update-snapshot` on the pull request. Only an owner, member or collaborator of the repository can start it this way. The workflow reacts to the comment with a rocket when it starts.
- Run it from the Actions tab (`workflow_dispatch`) with the pull request number, from any branch.

Either way, the run only checks the pull request and starts the workflow again on the pull request's branch.
That second run, listed under the branch in the Actions tab:

1. renders the baselines on Ubuntu and Windows with Node `lts/*`, using the same `coverage:u` and `testcase:u` tasks as `verify:ci`,
2. commits the changed `linux/` and `win32/` baselines to the branch in one `test: update snapshot` commit,
3. comments on the pull request with the commit, or says that no snapshot changed or that the update failed.

Review the new renders in the commit.
The commit is authored by `repobuddy[bot]` and pushed with a token of the repobuddy GitHub App, so it starts the `pull-request` checks like any other push.

The workflow refuses to run when:

- the pull request comes from a fork. Its code would run in a workflow that can push to the repository. Update the baselines locally with `pnpm test:u` instead.
- the pull request is closed.
- the branch does not have this version of `update-snapshot.yml`, because the run on the branch uses the branch's copy. Update the branch from `main`.
- the branch moves while the baselines render. Run it again.

The render runs on the pull request's branch, not on `main`, so it uses that branch's caches and cannot write to the caches of `main`.
The render jobs have a read-only token. Only the commit job can push, and it fails if the patches touch any file outside `__vis__/linux/` or `__vis__/win32/`.
The commit job creates the app token from the `REPOBUDDY_APP_ID` and `REPOBUDDY_APP_PRIVATE_KEY` organization secrets, limited to this repository and to `contents: write`.

## Pull requests that only change baselines

The `main` ruleset requires the `all-checks` status. The `pull-request` workflow produces it, so it must run on every pull request to `main`.
The workflow has no `paths-ignore` filter for this reason: a filter that skips the workflow leaves `all-checks` pending forever and blocks the merge.
A baseline-only pull request runs the full matrix once and passes when the baselines already match.
