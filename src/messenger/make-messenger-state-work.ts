import {
  GameState,
  MessengerStateType,
  MessengerStateWork,
  MessengerId,
} from "../types.ts";
import { randomFloat } from "../util/random-float.ts";

export const [
  MESSENGER_ACTIVITY_DURATION_MIN,
  MESSENGER_ACTIVITY_DURATION_MAX,
] = [5e3, 10e3] as const;
export const [MESSENGER_ACTIVITY_MONEY_MIN, MESSENGER_ACTIVITY_MONEY_MAX] = [
  1, 5,
] as const;

export function makeMessengerStateWork(
  messengerId?: MessengerId,
  state?: GameState,
  {
    startTime = Date.now(),
  }: {
    startTime?: number;
  } = {}
): MessengerStateWork {
  const messenger = state && messengerId ? state.messengers[messengerId] : null;
  const [moneyMin, moneyMax] = [
    MESSENGER_ACTIVITY_MONEY_MIN,
    MESSENGER_ACTIVITY_MONEY_MAX,
  ];
  const money = Math.ceil(
    1.1 ** ((messenger?.level ?? 1) - 1) * randomFloat(moneyMin, moneyMax)
  );
  const duration =
    0.95 ** ((messenger?.level ?? 1) - 1) *
    randomFloat(
      MESSENGER_ACTIVITY_DURATION_MIN,
      MESSENGER_ACTIVITY_DURATION_MAX
    );
  return {
    type: MessengerStateType.Work,
    startTime,
    duration,
    money,
  };
}
