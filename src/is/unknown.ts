import type { Equal } from '../type/equal.ts'

/**
 * Returns True if T is unknown.
 */
export type Unknown<T> = Equal<T, unknown>
