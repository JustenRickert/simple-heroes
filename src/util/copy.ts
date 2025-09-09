export function copy<T extends Record<PropertyKey, unknown>>(t: T) {
  return { ...t };
}
