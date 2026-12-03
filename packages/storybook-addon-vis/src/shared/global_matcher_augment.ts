///  <reference types="@vitest/browser/context" />

import type { ImageSnapshotMatcher } from 'vitest-plugin-vis/client-api'

// storybook/test (Storybook 11) bundles its own copy of the expect types, so the jest namespace below does not reach it.
declare module 'storybook/test' {
	interface Assertion<T> extends ImageSnapshotMatcher {}
}

declare global {
	namespace jest {
		interface Matchers<R, T> extends ImageSnapshotMatcher {}
	}
}
