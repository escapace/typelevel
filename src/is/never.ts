import type { Equal } from '../type/equal.ts'

/**
 * Returns True if T is never.
 */
export type Never<T> = Equal<T, never>
