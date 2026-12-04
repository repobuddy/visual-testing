import { isSnapshotEnabled } from '../client/storybook/tags.ts'

/**
 * Resolve the auto snapshot options of a story test.
 *
 * The story decides first: its `snapshot` and `!snapshot` tags and its `parameters.snapshot`
 * win over the `meta.vis` that a Vitest hook set on the test before the story ran.
 *
 * - `enable` comes from `parameters.snapshot.enable`, then from the `snapshot`/`!snapshot` tags.
 *   Only when the story sets neither does `meta.vis.enable` apply (default `false`).
 * - Every other field of `meta.vis` applies unless `parameters.snapshot` sets the same field.
 * - `tags` is always the story's tags.
 */
export function resolveAutoSnapshotOptions(
	tags: string[],
	snapshotParam: Record<string, unknown> | undefined,
	testMeta: Record<string, unknown> | undefined,
) {
	const { enable: metaEnable, ...metaOptions } = testMeta ?? {}
	const enable =
		(snapshotParam?.enable as boolean | undefined) ??
		(hasSnapshotTag(tags) ? isSnapshotEnabled(tags) : ((metaEnable as boolean | undefined) ?? false))
	return { ...metaOptions, ...snapshotParam, enable, tags }
}

function hasSnapshotTag(tags: string[]) {
	return tags.includes('snapshot') || tags.includes('!snapshot')
}
