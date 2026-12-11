import type pixelMatch from 'pixelmatch'
import type { Options as SsimDiffOptions } from 'ssim.js'
import type { SnapshotMeta } from '../auto_snapshots/snapshot_meta.ts'
import type { NAME } from './constants.ts'

export type Awaitable<T> = T | PromiseLike<T>

export interface ImageSnapshotTimeoutOptions {
	/**
	 * Timeout for taking the snapshot.
	 *
	 * Default: 30000 ms (30 seconds)
	 */
	timeout?: number | undefined
}

export interface ImageSnapshotKeyOptions {
	/**
	 * Customize the `snapshotKey` of the snapshot.
	 */
	snapshotKey?: string | undefined
}

export interface ReviewImageOptions {
	/**
	 * When the snapshot mismatches, write a review image (`<name>.review.png`) next to the diff.
	 *
	 * - `true`: place the baseline, result, and diff crops of each changed region side by side,
	 *   so a person or an agent can see what changed without opening the full images.
	 *   When cropping does not help (the image size changed, there are many regions,
	 *   the regions cover most of the image, or no region is found),
	 *   place the whole baseline, result, and diff side by side instead.
	 * - `'full'`: always place the whole baseline, result, and diff side by side.
	 * - `false`: do not write the review image.
	 *
	 * The changed regions are written as JSON next to the diff either way.
	 *
	 * @default true
	 */
	reviewImage?: boolean | 'full' | undefined
}

export interface AnimationsOptions {
	/**
	 * What to do with CSS animations and transitions before the snapshot is taken.
	 *
	 * - `'disabled'`: finish finite animations and transitions, and cancel infinite ones,
	 *   so animated components produce a stable image.
	 * - `'allow'`: leave animations running.
	 *
	 * @default 'allow'
	 */
	animations?: 'disabled' | 'allow' | undefined
}

export interface MaskOptions {
	/**
	 * Regions to paint over before the snapshot is taken,
	 * so content that changes on every run (timestamps, avatars, ads, random data)
	 * does not fail the comparison.
	 *
	 * Each entry is a CSS selector, a locator, or an element.
	 * Every match is masked, including the ones outside the subject's own tree.
	 * Entries that match nothing are ignored.
	 */
	mask?: Array<string | MaskLocator | Element> | undefined
	/**
	 * Color of the mask boxes. Any CSS color.
	 *
	 * @default '#FF00FF'
	 */
	maskColor?: string | undefined
}

/**
 * A locator such as the one returned by `page.getByTestId()`.
 */
export type MaskLocator = { selector: string }

export type ComparisonMethod = 'pixel' | 'ssim'

export type FailureThresholdOptions = {
	/**
	 * Failure threshold should measure in `pixel` or `percent`.
	 *
	 * Default is `pixel`.
	 */
	failureThresholdType?: 'pixel' | 'percent' | undefined
	/**
	 * Failure tolerance threshold.
	 *
	 * If `failureThresholdType` is `pixel`, the value is the number of pixels that are allowed to be different.
	 * If `failureThresholdType` is `percent`, the value is the percentage of pixels that are allowed to be different.
	 *
	 * Default is `0`.
	 *
	 * @example
	 * ```ts
	 * // Allow 10 pixels to be different
	 * failureThresholdType: 'pixel'
	 * failureThreshold: 10
	 *
	 * // Allow 10% of pixels to be different
	 * failureThresholdType: 'percent'
	 * failureThreshold: 10
	 * ```
	 */
	failureThreshold?: number | undefined
}

export type SsimComparisonOptions<M = 'ssim'> = {
	comparisonMethod: M
	/**
	 * Custom options passed to 'ssim'
	 */
	diffOptions?: Partial<SsimDiffOptions> | undefined
}

export type { SsimDiffOptions }

export type PixelComparisonOptions<M = 'pixel'> = {
	comparisonMethod?: M | undefined
	/**
	 * Custom options passed to 'pixelmatch'
	 */
	diffOptions?: PixelDiffOptions | undefined
}

export type PixelDiffOptions = Parameters<typeof pixelMatch>[5]

export type ImageSnapshotCompareOptions<M extends ComparisonMethod = 'pixel'> = (M extends 'ssim'
	? SsimComparisonOptions<M>
	: PixelComparisonOptions<M>) &
	FailureThresholdOptions

export type ImageSnapshotSubjectOptions = {
	/**
	 * Specify the query of the subject element.
	 *
	 * If the query matches multiple elements, the first visible one is used.
	 * If the test does not have an element with the specified query,
	 * the `body` element will be used.
	 * If the query only matches hidden elements, the snapshot fails right away.
	 */
	subject?: string | undefined
}
export type ToMatchImageSnapshotOptions<M extends ComparisonMethod = 'pixel'> = ImageSnapshotTimeoutOptions &
	ImageSnapshotKeyOptions &
	ImageSnapshotCompareOptions<M> &
	ReviewImageOptions &
	AnimationsOptions &
	MaskOptions & {
		/**
		 * Expect the matcher to fail.
		 * If it passes, it will throw an error with details.
		 */
		expectToFail?: boolean | undefined
		/**
		 * Create a baseline image when none exists on disk.
		 *
		 * If `true`, the captured image is written to the baseline path and the assertion succeeds,
		 * without Vitest `-u` / `updateSnapshot: 'all'`.
		 *
		 * @default false
		 */
		createMissingBaseline?: boolean | undefined
	}

export interface PageImageSnapshotOptions {
	/**
	 * Capture the whole content of the test page instead of its viewport.
	 *
	 * Supported with the `playwright` provider.
	 *
	 * @default false
	 */
	fullPage?: boolean | undefined
}

export type ToMatchPageImageSnapshotOptions<M extends ComparisonMethod = 'pixel'> = ToMatchImageSnapshotOptions<M> &
	PageImageSnapshotOptions

export type SnapshotTestMeta = {
	meta: {
		[NAME]?: SnapshotMeta<ComparisonMethod>
	}
}

export type ImageSnapshotComparisonInfo = {
	/**
	 * Path to the project root.
	 */
	projectRoot: string
	/**
	 * Path to the baseline image relative to the project root.
	 */
	baselinePath: string
	/**
	 * Path to the result image relative to the project root.
	 */
	resultPath: string
	/**
	 * Path to the diff image relative to the project root.
	 */
	diffPath: string
	/**
	 * Base64 encoded baseline image.
	 * Undefined if the baseline image does not exist.
	 */
	baseline?: string | undefined
	/**
	 * Base64 encoded result image.
	 */
	result: string
	/**
	 * Base64 encoded diff image.
	 */
	diff?: string | undefined
} & ImageSnapshotTimeoutOptions &
	FailureThresholdOptions &
	ReviewImageOptions &
	(SsimComparisonOptions | PixelComparisonOptions)

export type MatchImageSnapshotOptions = ImageSnapshotTimeoutOptions &
	ImageSnapshotCompareOptions<any> &
	ImageSnapshotKeyOptions &
	ReviewImageOptions &
	AnimationsOptions &
	Omit<MaskOptions, 'mask'> & {
		/**
		 * Selectors of the regions to mask. Locators and elements are converted before they reach the server.
		 */
		mask?: string[] | undefined
		/**
		 * When `true`, write a missing baseline on first run (see {@link ToMatchImageSnapshotOptions} `createMissingBaseline`).
		 */
		createMissingBaseline?: boolean | undefined
	}

/**
 * Cleanup returned by a theme function of `auto`.
 * Runs after the snapshot of that theme, even if the snapshot fails.
 */
export type ThemeCleanup = () => Promise<void> | void

/**
 * What a theme function of `auto` returns.
 * `false` skips the snapshot of the theme,
 * and a function is a {@link ThemeCleanup}, like the cleanup of `useEffect`.
 */
export type ThemeResult = boolean | void | ThemeCleanup

export type SetupVisOptions<GM extends Record<string, any> | unknown = unknown> = {
	auto?:
		| boolean
		| (<C extends ComparisonMethod, M extends Record<string, any> | unknown = unknown>(
				options: SnapshotMeta<C> & M & GM,
		  ) => ThemeResult | Promise<ThemeResult>)
		| Record<
				string,
				| boolean
				| (<C extends ComparisonMethod, M extends Record<string, any> | unknown = unknown>(
						options: SnapshotMeta<C> & M & GM,
				  ) => ThemeResult | Promise<ThemeResult>)
		  >
	/**
	 * Restores the page after the auto snapshots of a test.
	 *
	 * Prefer returning a cleanup function from each theme function instead,
	 * which restores the page after that theme without guessing the default state.
	 * Both can be used together; `reset` runs last.
	 *
	 * The theme functions of `auto` change the page and leave the last theme applied.
	 * `reset` runs once after them, so the next test, and any `afterEach` hook that runs later,
	 * sees the page in its default state.
	 * It receives the same options as the theme functions.
	 * It does not run for a test that takes no auto snapshot.
	 *
	 * @example
	 * ```ts
	 * vis.setup({
	 *   auto: {
	 *     light() { document.documentElement.classList.remove('dark') },
	 *     dark() { document.documentElement.classList.add('dark') },
	 *   },
	 *   reset() { document.documentElement.classList.remove('dark') },
	 * })
	 * ```
	 */
	reset?:
		| (<C extends ComparisonMethod, M extends Record<string, any> | unknown = unknown>(
				options: SnapshotMeta<C> & M & GM,
		  ) => Promise<void> | void)
		| undefined
	/**
	 * Default {@link ToMatchImageSnapshotOptions#createMissingBaseline} for auto snapshots.
	 *
	 * @default false
	 */
	createMissingBaseline?: boolean | undefined
	/**
	 * Default {@link AnimationsOptions#animations} for auto snapshots.
	 *
	 * @default 'allow'
	 */
	animations?: 'disabled' | 'allow' | undefined
	/**
	 * Take auto snapshots of the whole page instead of the subject.
	 * Same as {@link PageImageSnapshotOptions#fullPage} of `page.toMatchImageSnapshot()`.
	 *
	 * A test or story can override it with `setAutoSnapshotOptions({ fullPage })`.
	 *
	 * @default false
	 */
	fullPage?: boolean | undefined
}
