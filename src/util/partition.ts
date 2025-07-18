export function partition<T>(ts: T[], predicate: (t: T) => boolean) {
  const ls: T[] = [];
  const rs: T[] = [];
  for (const t of ts) {
    if (predicate(t)) ls.push(t);
    else rs.push(t);
  }
  return [ls, rs] as const;
}
