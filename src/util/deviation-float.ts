import { invariant } from "./invariant.ts";

export function deviationFloat(f: number, percent: number) {
  invariant(0 < percent && percent < 1);
  const d = percent * f;
  const r = 2 * (Math.random() - 0.5);
  return f + r * d;
}
