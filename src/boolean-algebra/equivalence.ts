import type { False, True } from './values.ts'
import type { Not } from './not.ts'
import type { Xor } from './xor.ts'

/**
 * Returns True if both A and B are identical.
 */
export type Equivalence<A extends False | True, B extends False | True> = Not<Xor<A, B>>
