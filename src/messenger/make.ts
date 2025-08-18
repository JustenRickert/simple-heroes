import { ConfigPlaceActivity } from "../places/config.ts";
import {
  GameState,
  Messenger,
  MessengerActivityGeneration,
  MessengerActivityPlace,
  MessengerActivityType,
  MessengerId,
} from "../types.ts";
import { randomFloat } from "../util/random-float.ts";
import { randomInt } from "../util/random-int.ts";
import { uniqueId } from "../util/unique-id.ts";
import { activityMoneyRange } from "./activity.ts";

// TODO
export const [
  MESSENGER_ACTIVITY_DURATION_MIN,
  MESSENGER_ACTIVITY_DURATION_MAX,
] = [5e3, 10e3] as const;

function makeMessengerActivityGenerationInitial(): MessengerActivityGeneration {
  const [moneyMin, moneyMax] = activityMoneyRange();
  const money = randomInt(moneyMin, moneyMax);
  const duration = randomInt(
    MESSENGER_ACTIVITY_DURATION_MIN,
    MESSENGER_ACTIVITY_DURATION_MAX
  );
  return {
    type: MessengerActivityType.Generation,
    startTime: Date.now(),
    duration,
    money,
  };
}

export function makeMessengerActivityGeneration(
  messengerId: MessengerId,
  state: GameState
): MessengerActivityGeneration {
  const messenger = state.messengers[messengerId];
  const [moneyMin, moneyMax] = activityMoneyRange();
  const money = randomInt(moneyMin, moneyMax);
  const duration =
    0.95 ** (messenger.level - 1) *
    randomFloat(
      MESSENGER_ACTIVITY_DURATION_MIN,
      MESSENGER_ACTIVITY_DURATION_MAX
    );
  return {
    type: MessengerActivityType.Generation,
    startTime: Date.now(),
    duration,
    money,
  };
}

export function makeMessengerActivityPlace(
  messengerId: MessengerId,
  config: ConfigPlaceActivity,
  state: GameState
): MessengerActivityPlace {
  const messenger = state.messengers[messengerId];
  const duration =
    0.95 ** (messenger.level - 1) * randomFloat(...config.duration);
  return {
    type: MessengerActivityType.Place,
    activityPlaceId: config.placeId,
    activityName: config.name,
    startTime: Date.now(),
    duration,
    experience: 5,
  };
}

export function makeMessenger(): Messenger {
  const id: MessengerId = `messenger-${uniqueId()}`;
  return {
    id,
    activity: makeMessengerActivityGenerationInitial(),
    experience: 0,
    level: 1,
  };
}
