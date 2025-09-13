export function copy<T extends Record<PropertyKey, unknown> | undefined>(
  t: T
): T {
  if (!t) return t;
  return { ...t };
}
