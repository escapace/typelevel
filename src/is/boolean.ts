import type { False, True } from '../boolean-algebra/values.ts'

/**
 * Returns True if T is a boolean.
 */
export type Boolean<T> = T extends boolean ? True : False
