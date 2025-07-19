import { invariant } from "./invariant.ts";

export function chance(p: number) {
  invariant(0 <= p && p <= 1);
  return Math.random() < p;
}
