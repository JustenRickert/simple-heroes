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
import { CONFIG_MESSENGER_UPGRADE_LIST } from "./config.ts";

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
  const multiplier = CONFIG_MESSENGER_UPGRADE_LIST.reduce(
    (multiplier, config) => {
      if (!messenger.upgrades[config.id]) return multiplier;
      multiplier.money *= config.multiplier.money ?? 1;
      multiplier.duration *= config.multiplier.duration ?? 1;
      return multiplier;
    },
    { money: 1, duration: 1 }
  );
  const [moneyMin, moneyMax] = activityMoneyRange();
  const money = Math.ceil(multiplier.money * randomFloat(moneyMin, moneyMax));
  const duration =
    multiplier.duration *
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
  const multiplier = CONFIG_MESSENGER_UPGRADE_LIST.reduce(
    (multiplier, config) => {
      if (!messenger.upgrades[config.id]) return multiplier;
      multiplier.money *= config.multiplier.money ?? 1;
      multiplier.duration *= config.multiplier.duration ?? 1;
      return multiplier;
    },
    { money: 1, duration: 1 }
  );
  // TODO(hmmmm) So, I was originally planning to have divergent upgrade paths,
  // or like upgrade "trees." I started to get confused about it and kind of
  // changed my mind about implementing it, but here we get to something that
  // doesn't really make sense. We want to upgrade messengers to do these
  // activities faster, but we have upgrades that actually make them do them
  // slower. Either we need more braindead upgrades (kind of like cookie
  // clicker), or we do need to implement the upgrades "tree" (and opt into the
  // complexity that accompanies that).
  const duration =
    multiplier.duration *
    0.95 ** (messenger.level - 1) *
    randomFloat(...config.duration);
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
    upgrades: {},
    activity: makeMessengerActivityGenerationInitial(),
    experience: 0,
    level: 1,
  };
}
