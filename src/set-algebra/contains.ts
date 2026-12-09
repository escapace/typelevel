import type { False, True } from '../boolean-algebra/values.ts'
import type { Equal } from '../type/equal.ts'

/**
 * Returns True if B is a subset of A.
 */
export type Contains<A, B> = Equal<B extends A ? True : False, True>
