import type { True as TRUE } from '../boolean-algebra/values.ts'
import type { Equal } from '../type/equal.ts'

/**
 * Asserts that T is True.
 */
export type True<T extends TRUE> = Equal<T, TRUE>
