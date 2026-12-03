import { visAnnotations } from 'storybook-addon-vis/vitest-setup'

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
	// Merged here so Storybook's Vitest addon picks it up: no `setProjectAnnotations()` in `vitest.setup.ts`.
	...visAnnotations,
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
	},
	tags: ['snapshot'],
}

export default preview
