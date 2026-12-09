import type { False as FALSE } from '../boolean-algebra/values.ts'
import type { Equal } from '../type/equal.ts'

/**
 * Asserts that T is False.
 */
export type False<T extends FALSE> = Equal<T, FALSE>
