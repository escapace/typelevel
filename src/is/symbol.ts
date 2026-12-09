import type { False, True } from '../boolean-algebra/values.ts'

/**
 * Returns True if T is a symbol.
 */
export type Symbol<T> = T extends symbol ? True : False
