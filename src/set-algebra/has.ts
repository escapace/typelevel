import type { Not } from '../boolean-algebra/not.ts'
import type { Never } from '../is/never.ts'

/**
 * Returns True if B has any value in A.
 */
export type Has<A, B> = Not<Never<Extract<A, B>>>
