export function updateById<Id extends string, T extends { id: Id }>(
  id: Id,
  fn: (t: T) => T,
  ts: T[]
): T[];
export function updateById<Id extends string, T extends { id: Id }>(
  id: Id,
  fn: (t: T) => T,
  ts: Record<Id, T>
): Record<Id, T>;
export function updateById<Id extends string, T extends { id: Id }>(
  id: Id,
  fn: (t: T) => T,
  ts: T[] | Record<Id, T>
) {
  if (Array.isArray(ts)) {
    const index = ts.findIndex((t) => t.id === id);
    return [...ts.slice(0, index), fn(ts[index]), ...ts.slice(index + 1)];
  }
  return {
    ...ts,
    [id]: fn(ts[id]),
  };
}
