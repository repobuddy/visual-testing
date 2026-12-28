import { readFileSync } from 'node:fs'
import { platform } from 'node:process'
import { globSync } from 'glob'
import ci from 'is-ci'
import { basename, resolve } from 'pathe'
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
					return collectImageSnapshotResults(snapshotRootDir, snapshotSubpath, taskId)
				})
		},
	}
}

function collectImageSnapshotResults(
	snapshotRootDir: string,
	snapshotSubpath: string,
	taskId: string,
): ImageSnapshotResults[] {
	// CSF 3, and CSF Next stories without `story.test()`: `<story>-<key>.png`
	// CSF Next stories with `story.test()`: `<story>/base-story-<key>.png`
	// CSF Next child tests: `<story>/<test>-<key>.png`
	const lookups = [
		{ glob: `${taskId}-*.png`, fileTaskId: taskId },
		{ glob: `${taskId}/base-story-*.png`, fileTaskId: 'base-story' },
		{ glob: `*/${taskId}-*.png`, fileTaskId: taskId },
	]

	const seen = new Set<string>()
	const results: ImageSnapshotResults[] = []

	for (const lookup of lookups) {
		for (const type of ['baseline', 'result', 'diff'] as const) {
			const kindDir = type === 'baseline' ? BASELINE_DIR : type === 'result' ? RESULT_DIR : DIFF_DIR
			for (const filePath of findSnapshotFiles(
				snapshotRootDir,
				kindDir,
				snapshotSubpath,
				lookup.glob,
				lookup.fileTaskId,
			)) {
				if (seen.has(filePath)) continue
				seen.add(filePath)
				results.push(mapFileToResult(filePath, snapshotRootDir, type))
			}
		}
	}

	return results
}

function findSnapshotFiles(
	snapshotRootDir: string,
	kindDir: string,
	snapshotSubpath: string,
	taskGlob: string,
	taskId: string,
): string[] {
	const snapshotGlob = resolve(snapshotRootDir, kindDir, snapshotSubpath, taskGlob)
	const taskIdRegex = new RegExp(`${taskId}-[^-]*.png$`)
	return globSync(snapshotGlob).filter(
		(filePath) => taskIdRegex.test(filePath) && !filePath.endsWith(REVIEW_IMAGE_SUFFIX),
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
