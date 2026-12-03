import { join } from 'node:path'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import react from '@vitejs/plugin-react'
import { playwright } from '@vitest/browser-playwright'
import { defineProject } from 'vitest/config'
import { storybookVis } from '#storybook-addon-vis/vitest-plugin'

export default defineProject({
	plugins: [
		react(),
		storybookTest({ configDir: join(import.meta.dirname, '.storybook') }),
		storybookVis({
			subject: '[data-testid="subject"]',
			shortenLongSnapshotPaths: true,
		}),
		{
			name: 'override',
			config() {
				return {
					test: {
						include: [
							'src/client/**/*.{spec,test,unit,accept,integrate,system,study,perf,stress}.{ts,tsx}',
							'src/shared/**/*.{spec,test,unit,accept,integrate,system,study,perf,stress}.{ts,tsx}',
						],
					},
				}
			},
		},
	],
	test: {
		name: 'sav',
		browser: {
			enabled: true,
			headless: true,
			// storybookTest() turns off API permissions that are not set here; cdp() needs both.
			api: { allowWrite: true, allowExec: true },
			provider: playwright(),
			instances: [{ browser: 'chromium', viewport: { width: 1280, height: 720 } }],
		},
		setupFiles: ['.storybook/vitest.setup.ts'],
		// enables globals only for testing global usage
		globals: true,
	},
})
