import dedent from 'dedent'
import { extractAutoSnapshotOptions } from '../../auto_snapshots/_extract_auto_snapshot_options.ts'
import type { SnapshotMeta } from '../../auto_snapshots/snapshot_meta.ts'
import type { SetupVisSuiteCommand } from '../../shared/commands.types.ts'
import type { ComparisonMethod, SetupVisOptions, ThemeCleanup, ThemeResult } from '../../shared/types.ts'
import { matchPageImageSnapshotAction } from '../actions/match_page_image_snapshot_action.ts'
import { shouldTakeSnapshot } from '../snapshot/should_take_snapshot.ts'
import { toTaskId } from '../task/task_id.ts'
import { ctx } from './_ctx.ts'
import { resolveSubject } from './resolve_subject.ts'

export function autoSnapshotMatcher<GM extends Record<string, any> | unknown = unknown>(
	commands: SetupVisSuiteCommand,
	expect: any,
) {
	let subject: string | undefined

	return {
		async setup() {
			subject = (await commands.setupVisSuite()).subject
		},
		createMatcher<C extends ComparisonMethod, M extends Record<string, any> | unknown = unknown>(
			themes: Record<string, boolean | ((options: SnapshotMeta<C> & M & GM) => ThemeResult | Promise<ThemeResult>)>,
			suiteDefaults?:
				| Pick<SetupVisOptions<GM>, 'createMissingBaseline' | 'animations' | 'fullPage' | 'reset'>
				| undefined,
		) {
			return async function matchImageSnapshot() {
				const test = ctx.getCurrentTest()

				const meta = extractAutoSnapshotOptions(test)
				if (!shouldTakeSnapshot(meta)) return
				const errors: Array<[string, Error]> = []
				let resetError: Error | undefined
				for (const themeId in themes) {
					let cleanup: ThemeCleanup | undefined
					try {
						await new Promise((a) => setTimeout(a, 10))
						const theme = themes[themeId]
						const r = typeof theme === 'function' ? await theme(meta! as any) : theme
						if (typeof r === 'function') cleanup = r
						if (r === false) continue
						const effectiveCreateMissingBaseline =
							meta != null && Object.hasOwn(meta as object, 'createMissingBaseline')
								? (meta as { createMissingBaseline?: boolean }).createMissingBaseline
								: suiteDefaults?.createMissingBaseline
						const effectiveAnimations =
							meta != null && Object.hasOwn(meta as object, 'animations')
								? (meta as { animations?: 'disabled' | 'allow' }).animations
								: suiteDefaults?.animations
						const effectiveFullPage =
							meta != null && Object.hasOwn(meta as object, 'fullPage')
								? (meta as { fullPage?: boolean }).fullPage
								: suiteDefaults?.fullPage
						const options = {
							...meta,
							snapshotKey: meta?.snapshotKey ?? themeId,
							...(effectiveCreateMissingBaseline !== undefined
								? { createMissingBaseline: effectiveCreateMissingBaseline }
								: {}),
							...(effectiveAnimations !== undefined ? { animations: effectiveAnimations } : {}),
						}
						if (effectiveFullPage) {
							// `createVis()` receives the full Vitest browser `commands`,
							// which carry the page snapshot commands too.
							await matchPageImageSnapshotAction(commands as any, toTaskId(test!), { ...options, fullPage: true })
						} else {
							await expect(resolveSubject(meta?.subject ?? subject)).toMatchImageSnapshot(options)
						}
					} catch (error) {
						errors.push([themeId, error as Error])
					} finally {
						if (cleanup) {
							try {
								await cleanup()
							} catch (error) {
								errors.push([`${themeId} cleanup`, error as Error])
							}
						}
					}
				}
				if (suiteDefaults?.reset) {
					try {
						await suiteDefaults.reset(meta! as any)
					} catch (error) {
						resetError = error as Error
					}
				}
				if (resetError) {
					if (errors.length === 0) throw resetError
					errors.push(['reset', resetError])
				}
				if (errors.length > 0) {
					if (errors.length === 1) throw errors[0]![1]
					const taskId = toTaskId(test!)
					throw new AggregateError(
						errors.map(([, e]) => e),
						dedent`Snapshot \`${taskId}\` mismatched

					${errors
						.map(([themeId, error]) => {
							if (error === resetError) return `Reset failed: ${error.message}`
							return `Theme \`${themeId}\` failed: ${error.message}`
						})
						.join('\n\n')}`,
					)
				}
			}
		},
	}
}

export function toSuiteDefaults(
	options: Pick<SetupVisOptions<any>, 'createMissingBaseline' | 'animations' | 'fullPage' | 'reset'> | undefined,
) {
	const defaults = {
		...(options?.reset !== undefined ? { reset: options.reset } : {}),
		...(options?.createMissingBaseline !== undefined ? { createMissingBaseline: options.createMissingBaseline } : {}),
		...(options?.animations !== undefined ? { animations: options.animations } : {}),
		...(options?.fullPage !== undefined ? { fullPage: options.fullPage } : {}),
	}
	return Object.keys(defaults).length > 0 ? defaults : undefined
}
