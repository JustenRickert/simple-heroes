export function setId<T extends { id: string | number }>(t: T, ts: T[]) {
  const index = ts.findIndex((ot) => t.id === ot.id);
  return [...ts.slice(0, index), t, ...ts.slice(index + 1)];
}
