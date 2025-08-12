// deno-lint-ignore no-explicit-any
export const entries = Object.entries as <T extends Record<string, any>>(
  t: T
) => [keyof T, T[keyof T]][];
