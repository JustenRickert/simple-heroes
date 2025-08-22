export function logistic(midpoint: number, scale: number, x: number) {
  return 1 / (1 + Math.E ** (-scale * (x - midpoint)));
}

/**
 * A form of generalized logistic function
 */
export function gompertz(displacement: number, scale: number, x: number) {
  return Math.E ** -(Math.E ** (scale * (x - displacement)));
}
