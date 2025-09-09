/**
 * TODO name isn't great I think. It's a product percentage or something. I'm
 * not sure what the math name is called for this.
 */
export function probability(rate: number, diffLevel: number) {
  if (diffLevel <= 0) {
    return rate ** -(diffLevel - 1);
  }
  return 1 - (1 - rate) ** (diffLevel + 1);
}
