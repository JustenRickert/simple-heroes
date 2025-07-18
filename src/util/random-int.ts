import { randomFloat } from "./random-float.ts";

export function randomInt(low: number, high: number) {
  return Math.round(randomFloat(low, high));
}
