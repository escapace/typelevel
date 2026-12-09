import type { Difference } from './difference.ts'
import type { Union } from './union.ts'

/**
 * Returns a set of elements belonging to one but not both of two given sets.
 */
export type SymmetricDifference<A, B> = Union<Difference<A, B>, Difference<B, A>>
