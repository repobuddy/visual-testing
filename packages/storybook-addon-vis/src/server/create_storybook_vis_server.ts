import { readFileSync } from 'node:fs'
import { platform } from 'node:process'
import { globSync } from 'glob'
import ci from 'is-ci'
import { basename, relative, resolve } from 'pathe'
import {
	BASELINE_DIR,
	DIFF_DIR,
	getSnapshotSubpath,
	RESULT_DIR,
	REVIEW_IMAGE_SUFFIX,
	resolveSnapshotRootDirOption,
	resolveSnapshotSubpathWithinLimits,
	SNAPSHOT_ROOT_DIR,
} from 'vitest-plugin-vis/server-utils'
import type { ImageSnapshotResults } from '../shared/events.ts'
import type { StorybookVisOptions } from './types.ts'

export function createStorybookVisServer(options: StorybookVisOptions) {
	const visSuites = options.visProjects ?? [{}]
	return {
		options,
		async getImageSnapshotResults(name: string, importPath: string) {
			return visSuites
				.map((suite) => {
					const snapshotRootDir = resolveSnapshotRootDirOption(suite.snapshotRootDir, () => ({
						ci,
						rootDir: SNAPSHOT_ROOT_DIR,
						platform,
						projectName: suite.projectName,
						browserName: suite.browserName,
						providerName: suite.providerName,
						screenshotFailures: undefined,
						screenshotDirectory: undefined,
					}))
					const snapshotSubpathRaw = getSnapshotSubpath(importPath, suite)
					const snapshotBaselineRootAbs = resolve(snapshotRootDir, BASELINE_DIR)
					const snapshotSubpath = resolveSnapshotSubpathWithinLimits({
						snapshotBaselineRootAbs,
						rawSnapshotSubpath: snapshotSubpathRaw,
						shortenLongSnapshotPaths: suite.shortenLongSnapshotPaths === true,
					})
					return {
						snapshotRootDir,
						snapshotSubpath,
					}
				})
				.flatMap(({ snapshotRootDir, snapshotSubpath }) => {
					const taskId = name.replace(/[^a-z0-9]/gi, '-').toLowerCase()
					const taskGlob = `{${taskId}-*.png,${taskId}/base-story-*.png,*/${taskId}-*.png}`
					const baselineDir = resolve(snapshotRootDir, BASELINE_DIR, snapshotSubpath)
					const resultDir = resolve(snapshotRootDir, RESULT_DIR, snapshotSubpath)
					const diffDir = resolve(snapshotRootDir, DIFF_DIR, snapshotSubpath)
					const isSnapshotFile = (dir: string) => (filePath: string) =>
						isTaskSnapshotFile(relative(dir, filePath), taskId) && !filePath.endsWith(REVIEW_IMAGE_SUFFIX)
					const baselineFiles = globSync(resolve(baselineDir, taskGlob)).filter(isSnapshotFile(baselineDir))
					const resultFiles = globSync(resolve(resultDir, taskGlob)).filter(isSnapshotFile(resultDir))
					const diffFiles = globSync(resolve(diffDir, taskGlob)).filter(isSnapshotFile(diffDir))
					return [
						...baselineFiles.map((filePath) => mapFileToResult(filePath, snapshotRootDir, 'baseline')),
						...resultFiles.map((filePath) => mapFileToResult(filePath, snapshotRootDir, 'result')),
						...diffFiles.map((filePath) => mapFileToResult(filePath, snapshotRootDir, 'diff')),
					]
				})
		},
	}
}

/**
 * Whether `relPath` (relative to the story's snapshot subpath) belongs to `taskId`.
 *
 * - `<taskId>-<key>.png` — CSF 3 / CSF Next without `story.test()`
 * - `<taskId>/base-story-<key>.png` — CSF Next story with `story.test()`
 * - `<parent>/<taskId>-<key>.png` — CSF Next child test (`parent` is another story's folder)
 *
 * Anchored to the relative path so a shorter id (e.g. `foo`) does not pick up
 * `foo-base-story-x.png`, and a `Default` story does not also take `default/default-x.png`
 * (same basename → one Vis panel row).
 */
function isTaskSnapshotFile(relPath: string, taskId: string) {
	const rel = relPath.replaceAll('\\', '/')
	return (
		new RegExp(`^${taskId}-[^-]*\\.png$`).test(rel) ||
		new RegExp(`^${taskId}/base-story-[^-]*\\.png$`).test(rel) ||
		new RegExp(`^(?!${taskId}/)[^/]+/${taskId}-[^-]*\\.png$`).test(rel)
	)
}

function mapFileToResult(
	filePath: string,
	snapshotRootDir: string,
	type: ImageSnapshotResults['type'],
): ImageSnapshotResults {
	return {
		filePath,
		fileName: basename(filePath),
		snapshotRootDir,
		type,
		base64: readFileSync(filePath, 'base64'),
	}
}
