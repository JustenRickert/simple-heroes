import { deviationFloat } from "./deviation-float.ts";

export function deviationInt(n: number, percent: number) {
  return Math.round(deviationFloat(n, percent));
}
