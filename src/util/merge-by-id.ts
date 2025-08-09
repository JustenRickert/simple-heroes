import { DeepPartial, mergeRight } from "./merge-right.ts";

export function mergeById<Id extends string, T extends { id: Id }>(
  id: Id,
  t: DeepPartial<Omit<T, "id">>,
  ts: T[]
): T[];
export function mergeById<Id extends string, T extends { id: Id }>(
  id: Id,
  t: DeepPartial<Omit<T, "id">>,
  ts: Record<Id, T>
): Record<Id, T>;
export function mergeById<Id extends string, T extends { id: Id }>(
  id: Id,
  t: DeepPartial<Omit<T, "id">>,
  ts: T[] | Record<Id, T>
) {
  if (Array.isArray(ts)) {
    const index = ts.findIndex((ot) => id === ot.id);
    return [
      ...ts.slice(0, index),
      // deno-lint-ignore no-explicit-any
      mergeRight(ts[index] as any, t),
      ...ts.slice(index + 1),
    ];
  }
  return {
    ...ts,
    // deno-lint-ignore no-explicit-any
    [id]: mergeRight(ts[id] as any, t),
  };
}
