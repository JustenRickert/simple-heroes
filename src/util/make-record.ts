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

export function makeKeyedRecord<
  Key extends string,
  KeyValue extends string,
  T extends { [key in Key]: KeyValue },
>(key: Key, ts: T[]) {
  return ts.reduce(
    (acc, t) => {
      invariant(
        !(t[key] in acc),
        `Each record should have a unique key (${key})`
      );
      acc[t[key]] = t;
      return acc;
    },
    {} as Record<KeyValue, T>
  );
}
