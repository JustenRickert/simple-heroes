export function probability(rate: number, diffLevel: number) {
  if (diffLevel <= 0) {
    return rate ** -(diffLevel - 1);
  }
  return 1 - (1 - rate) ** (diffLevel + 1);
}
