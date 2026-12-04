import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/react-vite'
import addonDarkMode from '@storybook-community/storybook-dark-mode'
import addonVis from 'storybook-addon-vis'

export default definePreview({
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},

		a11y: {
			// 'todo' - show a11y violations in the test UI only
			// 'error' - fail CI on a11y violations
			// 'off' - skip a11y checks entirely
			test: 'error',
		},
	},
	addons: [
		addonDocs(),
		addonA11y(),
		addonDarkMode(),
		addonVis({
			auto: {
				x() {
					document.documentElement.dataset['visTheme'] = 'x'
				},
			},
			// Restores the page after the last theme (#1064).
			// `Button.stories.ts` checks it in `AfterSnapshot`.
			reset() {
				delete document.documentElement.dataset['visTheme']
			},
			// Snapshot only the stories, not their `story.test()` child tests (#1065).
			// `StoryTest.stories.ts` has a child test that opts back in.
			tests: false,
			createMissingBaseline: true,
		}),
	],
})
