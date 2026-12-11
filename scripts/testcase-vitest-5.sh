#!/usr/bin/env bash
# Runs testcases/vitest-5 on Vitest 5, outside the repo's workspace, against the packed packages.
#
#   scripts/testcase-vitest-5.sh        run the testcases
#   scripts/testcase-vitest-5.sh -u     update their baselines and copy them back
#
# The repo's workspace stays on Vitest 4, and a workspace package resolves `vitest` from its own
# devDependencies, so the testcases run in a copy with the packages installed from tarballs.
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
update=()
[[ "${1:-}" == "-u" ]] && update=(-u)

work="$(mktemp -d "${RUNNER_TEMP:-${TMPDIR:-/tmp}}/vitest-5.XXXXXX")"
trap 'rm -rf "$work"' EXIT

pnpm --dir "$root" exec turbo run build --filter=vitest-plugin-vis --filter=storybook-addon-vis
mkdir -p "$work/packs"
pnpm --dir "$root/packages/vitest-plugin-vis" pack --pack-destination "$work/packs" >/dev/null
pnpm --dir "$root/packages/storybook-addon-vis" pack --pack-destination "$work/packs" >/dev/null
vpv_tgz="$(ls "$work"/packs/vitest-plugin-vis-*.tgz)"
sav_tgz="$(ls "$work"/packs/storybook-addon-vis-*.tgz)"

cp -R "$root/testcases/vitest-5" "$work/testcases"
cd "$work/testcases"
echo '{ "name": "vitest-5-testcases", "private": true }' > package.json
cat >> pnpm-workspace.yaml <<YAML

overrides:
  vitest-plugin-vis: file:$vpv_tgz
  storybook-addon-vis: file:$sav_tgz
YAML

pnpm install --no-lockfile
pnpm --filter=vitest-5-vpv exec playwright install chromium

status=0
for testcase in vpv storybook; do
	echo "::group::vitest-5/$testcase"
	(cd "$testcase" && pnpm exec tsc --noEmit && pnpm exec vitest run "${update[@]}") || status=1
	echo "::endgroup::"
done

if [[ ${#update[@]} -gt 0 ]]; then
	for testcase in vpv storybook; do
		if [[ -d "$testcase/__vis__" ]]; then
			rsync -a --exclude local --exclude __diffs__ --exclude __results__ "$testcase/__vis__/" "$root/testcases/vitest-5/$testcase/__vis__/"
		fi
	done
fi
exit $status
