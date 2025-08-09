import { invariant } from "./invariant.ts";

export function makeRecord<S extends string, T extends { id: S }>(ts: T[]) {
  return ts.reduce(
    (acc, t) => {
      invariant(!(t.id in acc), "Each record should have a unique id");
      acc[t.id] = t;
      return acc;
    },
    {} as Record<S, T>
  );
}
export function makeNameRecord<S extends string, T extends { name: S }>(
  ts: T[]
) {
  return ts.reduce(
    (acc, t) => {
      invariant(!(t.name in acc), "Each record should have a unique name");
      acc[t.name] = t;
      return acc;
    },
    {} as Record<S, T>
  );
}
