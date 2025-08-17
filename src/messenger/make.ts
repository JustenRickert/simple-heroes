import { ConfigPlaceActivity } from "../places/config.ts";
import {
  Messenger,
  MessengerActivityGeneration,
  MessengerActivityPlace,
  MessengerActivityType,
  MessengerId,
} from "../types.ts";
import { randomInt } from "../util/random-int.ts";
import { uniqueId } from "../util/unique-id.ts";
import { activityMoneyRange } from "./activity.ts";

// TODO
export const [
  MESSENGER_ACTIVITY_DURATION_MIN,
  MESSENGER_ACTIVITY_DURATION_MAX,
] = [2.5e3, 7.5e3] as const;

export function makeMessengerActivityGeneration(): MessengerActivityGeneration {
  const [moneyMin, moneyMax] = activityMoneyRange();
  const money = randomInt(moneyMin, moneyMax);
  return {
    type: MessengerActivityType.Generation,
    startTime: Date.now(),
    duration: randomInt(
      MESSENGER_ACTIVITY_DURATION_MIN,
      MESSENGER_ACTIVITY_DURATION_MAX
    ),
    money,
  };
}

export function makeMessengerActivityPlace(
  config: ConfigPlaceActivity
): MessengerActivityPlace {
  return {
    type: MessengerActivityType.Place,
    activityPlaceId: config.placeId,
    activityName: config.name,
    startTime: Date.now(),
    duration: randomInt(0.9 * config.duration, 1.1 * config.duration),
    experience: 5,
  };
}

export function makeMessenger(): Messenger {
  const id: MessengerId = `messenger-${uniqueId()}`;
  return {
    id,
    activity: makeMessengerActivityGeneration(),
    experience: 0,
  };
}
