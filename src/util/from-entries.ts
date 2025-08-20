export const fromEntries = Object.fromEntries as <
  S extends string,
  // deno-lint-ignore no-explicit-any
  T extends any,
>(
  entries: [S, T][]
) => Record<S, T>;
