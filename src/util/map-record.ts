import { entries } from "./entries.ts";

export function mapRecord<S extends string, T, U>(
  fn: (t: T) => U,
  record: Record<S, T>
) {
  return Object.fromEntries(
    entries(record).map(([k, v]) => [k, fn(v)] as const)
  );
}
