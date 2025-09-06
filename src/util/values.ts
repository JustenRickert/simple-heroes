export const values = Object.values as <T extends Record<PropertyKey, unknown>>(
  t: T
) => T[keyof T][];
