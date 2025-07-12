export function updateId<T extends { id: string }>(
  id: T["id"],
  fn: (t: T) => T,
  ts: T[]
) {
  const index = ts.findIndex((t) => t.id === id);
  return [...ts.slice(0, index), fn(ts[index]), ...ts.slice(index + 1)];
}
