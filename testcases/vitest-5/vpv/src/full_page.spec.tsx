import { it } from 'vitest'
import { commands, page } from 'vitest/browser'

declare module 'vitest/browser' {
	interface BrowserCommands {
		baselineSize(specFile: string, name: string): Promise<{ width: number; height: number } | undefined>
	}
}

// The viewport is 1280x720, so a full page snapshot of this page is 1280x1000.
// A cropped capture fails the comparison with "The image size changed".
// With `-u` the comparison rewrites the baseline instead, so the test also checks the size of the baseline.
it('captures content beyond the viewport with fullPage', async ({ expect }) => {
	await page.render(
		<div style={{ height: '1000px', display: 'flex', flexDirection: 'column' }}>
			<div style={{ flex: 1, backgroundColor: 'greenyellow' }}>top</div>
			<div style={{ flex: 1, backgroundColor: 'cornflowerblue' }}>bottom</div>
		</div>,
	)
	await page.toMatchImageSnapshot({ fullPage: true, snapshotKey: 'full_page' })
	expect(
		await commands.baselineSize('full_page.spec.tsx', 'captures-content-beyond-the-viewport-with-fullpage-full_page'),
	).toEqual({ width: 1280, height: 1000 })
})
