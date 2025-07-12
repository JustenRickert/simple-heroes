export function intersperse<T>(ts: T[], joiner: T) {
  const rs: T[] = [ts[0]];
  for (const t of ts.slice(1)) {
    rs.push(joiner, t);
  }
  return rs;
}
