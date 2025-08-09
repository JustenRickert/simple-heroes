export function makeRecord<S extends string, T extends { id: S }>(ts: T[]) {
  return ts.reduce(
    (acc, t) => {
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
      acc[t.name] = t;
      return acc;
    },
    {} as Record<S, T>
  );
}
