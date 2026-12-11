# storybook-addon-vis on Vitest 5

This testcase is a copy of `testcases/sb-csf-3` that runs on Vitest 5.
`vitest.config.ts` sets `api` under `test`, not under `test.browser`, because Vitest 5 removed `browser.api`.

See [`../README.md`](../README.md) for how the Vitest 5 testcases run.
