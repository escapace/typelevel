import type { If } from '../type/if.ts'
import type { Unknown } from '../is/unknown.ts'
import type { List } from './list.ts'

type LU<T extends List> = T extends readonly [...infer _, infer U]
  ? U
  : T extends readonly [...infer _, (infer U)?]
    ? U | undefined
    : undefined

export type Last<T extends List, U = LU<T>> = If<Unknown<U>, never, U>
