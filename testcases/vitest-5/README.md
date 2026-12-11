# Vitest 5 testcases

The repo's workspace develops and tests the packages on Vitest 4.
These testcases run `vitest-plugin-vis` (`vpv`) and `storybook-addon-vis` (`storybook`) on Vitest 5.

They are not part of the repo's workspace.
A workspace package resolves `vitest` from its own `devDependencies`, which would load Vitest 4 next to Vitest 5.
So `scripts/testcase-vitest-5.sh`:

1. builds and packs both packages,
2. copies this folder out of the repo,
3. installs it with `overrides` that point both packages at the packed tarballs,
4. type-checks and runs each testcase.

The `vitest-5` job of `.github/workflows/pull-request.yml` runs it on every pull request.

## Running the testcases

```sh
CI=true pnpm testcase:vitest5      # compare with the committed baselines in __vis__/linux
CI=true pnpm testcase:vitest5 -u   # update the baselines and copy them back
```

Without `CI=true`, the plugin uses the `__vis__/local` baselines, which the copy does not have.
The snapshot update workflow does not update these baselines; update them with the `-u` command.
