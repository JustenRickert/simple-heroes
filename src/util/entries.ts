export const entries = Object.entries as <T extends Record<any, any>>(
  t: T
) => [keyof T, T[keyof T]][];
