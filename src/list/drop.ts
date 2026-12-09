import type { Tail } from './tail.ts'
import type { Head } from './head.ts'
import type { Cons } from './prepend.ts'

/**
 * Creates a slice of list T with N elements dropped from the beginning.
 */
export type Drop<N extends number, T extends any[], R extends any[] = []> = {
  0: T
  1: Drop<N, Tail<T>, Cons<Head<T>, R>>
}[T extends [] ? 0 : R['length'] extends N ? 0 : 1]
