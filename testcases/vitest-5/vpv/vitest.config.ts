import { readdir, readFile, stat } from 'node:fs/promises'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'
import { vis } from 'vitest-plugin-vis/config'

/**
 * Size of the most recently written baseline `<name>.png` of a spec file, under any `__vis__/<subpath>`.
 * `full_page.spec.tsx` checks it, because `testcase:u` rewrites a baseline instead of failing on a size change.
 */
async function baselineSize(_ctx: unknown, specFile: string, name: string) {
	const root = join(import.meta.dirname, '__vis__')
	const files = await Promise.all(
		(await readdir(root)).map(async (subpath) => {
			const file = join(root, subpath, '__baselines__', specFile, `${name}.png`)
			return stat(file).then(
				(s) => ({ file, mtime: s.mtimeMs }),
				() => undefined,
			)
		}),
	)
	const latest = files.filter((f) => f !== undefined).sort((a, b) => b.mtime - a.mtime)[0]
	if (!latest) return undefined
	const png = await readFile(latest.file)
	// The IHDR chunk holds the width and height at bytes 16 to 23.
	return { width: png.readUInt32BE(16), height: png.readUInt32BE(20) }
}

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react(),
		vis({
			preset: 'auto',
			comparisonMethod: 'ssim',
			diffOptions: { ssim: 'bezkrovny' },
			failureThreshold: 0.01,
			failureThresholdType: 'percent',
			timeout: 60000,
		}),
	],
	test: {
		name: 'vpv-vitest-5',
		browser: {
			commands: { baselineSize },
			enabled: true,
			headless: true,
			provider: playwright(),
			instances: [{ browser: 'chromium', viewport: { width: 1280, height: 720 } }],
		},
		include: [
			// But we are including them here to cover the scenario that
			// not all tests are stories.
			// Also, this is easier for the user to setup.
			'**/*.spec.ts?(x)',
		],
		setupFiles: ['vitest.setup.ts'],
	},
})
