/**
 * This function quickly approaches 1 when `diffLevel` goes positive, and slowly
 * approaches 0 when `t` goes negative.
 */
export function probability(rate: number, t: number) {
  if (t <= 0) {
    return rate ** -(t - 1);
  }
  return 1 - (1 - rate) ** (t + 1);
}
