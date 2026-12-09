import type { Equal } from '../type/equal.ts'

/**
 * Returns True if T is any.
 *
 * Types considered falsy in JS:
 * undefined | null | 0 | '' | false | void
 */
export type Any<T> = Equal<T, any>
