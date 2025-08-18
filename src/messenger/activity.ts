const MONEY_LOW = 5;
const MONEY_HIGH = 15;

export function activityMoneyRange() {
  return [MONEY_LOW, MONEY_HIGH] as const;
}
