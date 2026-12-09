import type { Not } from '../boolean-algebra/not.ts'
import type { Falsy } from './falsy.ts'

/**
 * Returns True if T is truthy.
 */
export type Truthy<T> = Not<Falsy<T>>
