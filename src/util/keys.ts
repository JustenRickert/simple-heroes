export const keys = Object.keys as <T extends Record<PropertyKey, unknown>>(
  t: T
) => (keyof T)[];
