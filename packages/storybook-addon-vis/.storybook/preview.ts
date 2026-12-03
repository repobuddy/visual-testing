import {
	createDarkModeDocsContainer,
	defineDarkModeParam,
	withDarkMode,
} from '@repobuddy/storybook/storybook-dark-mode'
import type { Preview } from '@storybook/react-vite'

import '../tailwind.css'
import { visAnnotations } from '#storybook-addon-vis/vitest-setup'

const preview: Preview = {
	// Merged here so Storybook's Vitest addon picks it up: no `setProjectAnnotations()` in `vitest.setup.ts`.
	...visAnnotations,
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/,
			},
		},
		docs: {
			codePanel: true,
			container: createDarkModeDocsContainer(),
		},
		options: {
			storySort: {
				order: [
					'Overview',
					'Changelog',
					'Reviewing Failures with Agents',
					'Installation',
					'Basic Setup',
					'Advance Setup',
				],
			},
		},
		...defineDarkModeParam({
			classTarget: 'html',
			stylePreview: true,
			darkClass: 'dark',
		}),
	},
	initialGlobals: {
		background: { value: 'dark' },
	},
	decorators: [
		withDarkMode({
			bodyClass: 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-100',
		}),
	],
}

export default preview
