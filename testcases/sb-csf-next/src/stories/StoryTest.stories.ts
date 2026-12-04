/**
 * CSF Next stories with `story.test()` child tests.
 *
 * Storybook wraps the child tests in a `describe` titled with the story name plus two trailing spaces.
 * The snapshots must land under `<story>/`, not `<story>--/` (#847).
 *
 * The preview sets `addonVis({ tests: false })` (#1065), so the story takes its snapshot
 * and its child tests do not, unless a child test sets `parameters.snapshot.enable: true`.
 */

import { expect, fn } from 'storybook/test'
import preview from '#.storybook/preview'

import { Button } from './Button.tsx'

const meta = preview.meta({
	title: 'Example/StoryTest',
	component: Button,
	args: { onClick: fn() },
})

export const Snap = meta.story({
	tags: ['snapshot'],
	args: { label: 'Snap' },
})

// No snapshot: `tests: false` skips the child tests, so `snap/variant-one-x.png` is not written.
Snap.test('variant one', async ({ canvas }) => {
	await expect(canvas.getByRole('button')).toBeInTheDocument()
})

// Writes `snap/opts-back-in-x.png`: `parameters.snapshot.enable` wins over `tests: false`.
Snap.test('opts back in', { parameters: { snapshot: { enable: true } } }, async ({ canvas }) => {
	await expect(canvas.getByRole('button')).toBeInTheDocument()
})
