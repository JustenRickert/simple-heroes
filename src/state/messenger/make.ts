import {
  Messenger,
  MessengerActivityGeneration,
  MessengerActivityType,
  MessengerId,
} from "../../types.ts";
import { deviationFloat } from "../../util/deviation-float.ts";
import { randomInt } from "../../util/random-int.ts";
import { uniqueId } from "../../util/unique-id.ts";
import { activityMoneyRange } from "./activity.ts";

export function makeMessengerActivityGeneration(): MessengerActivityGeneration {
  const durationAvg = 5e3;
  const [moneyMin, moneyMax] = activityMoneyRange();
  const money = randomInt(moneyMin, moneyMax);
  return {
    type: MessengerActivityType.Generation,
    startTime: Date.now(),
    durationAvg,
    duration: deviationFloat(durationAvg, 0.5),
    money,
  };
}

export function makeMessenger(): Messenger {
  const id: MessengerId = `messenger-${uniqueId()}`;
  return {
    id,
    activity: makeMessengerActivityGeneration(),
  };
}
