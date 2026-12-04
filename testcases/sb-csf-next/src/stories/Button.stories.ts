/**
 * Keep this file in CSF Next format to test the Storybook CSF Next support.
 */

import { expect, fn } from 'storybook/test'
import preview from '#.storybook/preview'

import { Button } from './Button.tsx'

const meta = preview.meta({
	title: 'Example/Button',
	component: Button,
	parameters: {
		// Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
		layout: 'centered',
	},
	// This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
	tags: ['autodocs'],
	// More on argTypes: https://storybook.js.org/docs/api/argtypes
	argTypes: {
		backgroundColor: { control: 'color' },
	},
	// Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#story-args
	args: { onClick: fn() },
})

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary = meta.story({
	tags: ['!snapshot'],
	args: {
		primary: true,
		label: 'Button',
	},
})

export const Secondary = meta.story({
	tags: ['snapshot'],
	args: {
		label: 'Button',
	},
})

export const Large = meta.story({
	args: {
		size: 'large',
		label: 'Button',
	},
})

export const Small = meta.story({
	args: {
		size: 'small',
		label: 'Button',
	},
})

/**
 * `button` also matches hidden buttons Storybook adds to the document,
 * so the snapshot must capture the visible one.
 * @see https://github.com/repobuddy/visual-testing/issues/848
 */
export const SnapshotSubject = meta.story({
	tags: ['snapshot'],
	parameters: { snapshot: { subject: 'button', timeout: 2000 } },
	args: {
		label: 'P',
	},
})

/**
 * Runs after `SnapshotSubject`, whose theme `x` marks the page.
 * The `reset` option of `addonVis()` removes the mark, so this story starts on a clean page.
 * @see https://github.com/repobuddy/visual-testing/issues/1064
 */
export const AfterSnapshot = meta.story({
	args: {
		label: 'Button',
	},
	play: async () => {
		await expect(document.documentElement.dataset['visTheme']).toBeUndefined()
	},
})
