import { entries } from "./entries.ts";
import { fromEntries } from "./from-entries.ts";
import { DeepPartial, mergeRight } from "./merge-right.ts";

export function mapRecord<S extends string, T, U>(
  fn: (t: T) => U,
  record: Record<S, T>
) {
  return fromEntries(entries(record).map(([k, v]) => [k, fn(v)] as const));
}

export function mapRecordHomomorphic<Id extends string, T>(
  fn: (t: T) => T,
  ts: Record<Id, T>
) {
  return fromEntries(entries(ts).map(([k, t]) => [k, fn(t)]));
}
