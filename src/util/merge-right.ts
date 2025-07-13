export function mergeRight<T extends Record<string, any>>(tl: T, tr: T) {
  if (tl === null) return null as unknown as T;
  const r: any = {};
  for (const key of Object.keys(tr)) {
    if (!(key in tl)) {
      r[key] = tr[key];
      continue;
    }
    const v = tl[key] ?? tr[key];
    if (typeof v === "object" && !Array.isArray(v))
      r[key] = mergeRight(tl[key], tr[key]);
    else r[key] = v;
  }
  return r as T;
}
