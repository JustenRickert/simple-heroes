export function logistic(midpoint: number, scale: number, x: number) {
  return 1 / (1 + Math.E ** (-(x - midpoint) / scale));
}
