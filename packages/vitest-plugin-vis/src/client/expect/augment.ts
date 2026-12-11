import type { ImageSnapshotMatcher } from './to_match_image_snapshot.types.ts'

declare global {
	namespace Chai {
		interface Assertion extends ImageSnapshotMatcher {}
	}
}
