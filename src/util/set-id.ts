export function setId<Id extends string, T extends { id: Id }>(
  t: T,
  ts: T[]
): T[];
export function setId<Id extends string, T extends { id: Id }>(
  t: T,
  ts: Record<Id, T>
): Record<Id, T>;
export function setId<Id extends string, T extends { id: Id }>(
  t: T,
  ts: T[] | Record<Id, T>
) {
  if (Array.isArray(ts)) {
    const index = ts.findIndex((ot) => t.id === ot.id);
    return [...ts.slice(0, index), t, ...ts.slice(index + 1)];
  }
  return {
    ...ts,
    [t.id]: t,
  };
}
