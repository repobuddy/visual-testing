import type { NamedOrDefaultProjectAnnotations } from 'storybook/internal/types'
import { expect } from 'storybook/test'
import { setAutoSnapshotOptions } from 'vitest-plugin-vis'
import { toMatchImageSnapshot } from '../client/expect/to_match_image_snapshot.ts'
import { isVitestBrowser } from '../client/is_vitest_browser.ts'
import { getCurrentTest } from '../client/vitest_proxy.ts'
import { resolveAutoSnapshotOptions } from './resolve_auto_snapshot_options.ts'

let extended = false

export const visAnnotations = {
	beforeEach(ctx) {
		if (!isVitestBrowser()) return
		if (!extended) {
			expect.extend({ toMatchImageSnapshot })
			extended = true
		}
		const test = getCurrentTest()

		setAutoSnapshotOptions(resolveAutoSnapshotOptions(ctx.tags, ctx.parameters?.snapshot, test?.meta.vis))
	},
} satisfies NamedOrDefaultProjectAnnotations<any>
