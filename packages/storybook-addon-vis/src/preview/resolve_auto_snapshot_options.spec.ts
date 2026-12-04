import { describe, it } from 'vitest'
import { resolveAutoSnapshotOptions } from './resolve_auto_snapshot_options.ts'

describe('resolveAutoSnapshotOptions', () => {
	it('enables a story tagged snapshot even when meta.vis disables it', ({ expect }) => {
		expect(resolveAutoSnapshotOptions(['snapshot'], undefined, { enable: false })).toEqual({
			enable: true,
			tags: ['snapshot'],
		})
	})

	it('disables a story tagged !snapshot even when meta.vis enables it', ({ expect }) => {
		expect(resolveAutoSnapshotOptions(['snapshot', '!snapshot'], undefined, { enable: true }).enable).toBe(false)
	})

	it('lets parameters.snapshot.enable win over the tags and meta.vis', ({ expect }) => {
		expect(resolveAutoSnapshotOptions(['snapshot'], { enable: false }, { enable: true }).enable).toBe(false)
		expect(resolveAutoSnapshotOptions(['!snapshot'], { enable: true }, { enable: false }).enable).toBe(true)
	})

	it('uses meta.vis.enable when the story has no snapshot tag nor parameters.snapshot.enable', ({ expect }) => {
		expect(resolveAutoSnapshotOptions(['dev'], undefined, { enable: true }).enable).toBe(true)
		expect(resolveAutoSnapshotOptions(['dev'], { timeout: 1 }, { enable: false }).enable).toBe(false)
	})

	it('defaults enable to false', ({ expect }) => {
		expect(resolveAutoSnapshotOptions([], undefined, undefined)).toEqual({ enable: false, tags: [] })
	})

	it('keeps the meta.vis fields that parameters.snapshot does not set', ({ expect }) => {
		expect(
			resolveAutoSnapshotOptions(
				['snapshot'],
				{ failureThreshold: 0.1 },
				{ enable: false, failureThreshold: 0.5, timeout: 1000 },
			),
		).toEqual({ enable: true, failureThreshold: 0.1, timeout: 1000, tags: ['snapshot'] })
	})

	it('always uses the story tags', ({ expect }) => {
		expect(resolveAutoSnapshotOptions(['snapshot'], { tags: ['x'] }, { tags: ['y'] }).tags).toEqual(['snapshot'])
	})

	describe('tests: false', () => {
		// Storybook tags a `story.test()` child with `test-fn` after the tags it inherits from its story.
		const childTags = ['dev', 'test', 'snapshot', 'test-fn']

		it('disables a child test that inherits the snapshot tag', ({ expect }) => {
			expect(resolveAutoSnapshotOptions(childTags, undefined, undefined, { tests: false }).enable).toBe(false)
		})

		it('keeps the story itself enabled', ({ expect }) => {
			expect(
				resolveAutoSnapshotOptions(['dev', 'test', 'snapshot'], undefined, undefined, { tests: false }).enable,
			).toBe(true)
		})

		it('disables a child test even when meta.vis enables it', ({ expect }) => {
			expect(resolveAutoSnapshotOptions(childTags, undefined, { enable: true }, { tests: false }).enable).toBe(false)
		})

		it('lets parameters.snapshot.enable turn a child test back on', ({ expect }) => {
			expect(resolveAutoSnapshotOptions(childTags, { enable: true }, undefined, { tests: false }).enable).toBe(true)
		})

		it('snapshots child tests by default', ({ expect }) => {
			expect(resolveAutoSnapshotOptions(childTags, undefined, undefined).enable).toBe(true)
			expect(resolveAutoSnapshotOptions(childTags, undefined, undefined, { tests: true }).enable).toBe(true)
		})
	})
})
