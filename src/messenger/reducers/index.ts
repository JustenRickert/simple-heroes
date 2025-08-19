import { identity } from "rxjs";

import { nextMessengerCost } from "../cost.ts";
import { levelUpExperienceCost } from "../level-up-experience-cost.ts";
import {
  makeMessenger,
  makeMessengerActivityGeneration,
  makeMessengerActivityPlace,
} from "../make.ts";
import { ConfigPlaceActivity } from "../../places/config.ts";
import {
  GameStateReducer,
  MessengerActivityType,
  MessengerId,
} from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { randomInt } from "../../util/random-int.ts";
import { setById } from "../../util/set-by-id.ts";
import { ConfigMessengerUpgrade } from "../config.ts";
import { withDefaults } from "../../util/with-defaults.ts";

export function addMessenger(): GameStateReducer {
  return (state) => {
    const cost = nextMessengerCost(state);
    const money = state.money - cost;
    invariant(money >= 0);
    const messenger = makeMessenger();
    return {
      ...state,
      money,
      messengers: setById(messenger, state.messengers),
    };
  };
}

export function stepGenerationActivity(
  messengerId: MessengerId,
  steps = 1
): GameStateReducer {
  if (steps === 0) return identity;

  // TODO more dynamic money amount
  const MONEY_LOW = steps * 3;
  const MONEY_HIGH = steps * 7;

  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    const money = state.money + randomInt(MONEY_LOW, MONEY_HIGH);
    messenger.activity = makeMessengerActivityGeneration(messengerId, state);
    return {
      ...state,
      money,
      messengers: setById(messenger, state.messengers),
    };
  };
}

export function startMessengerActivityPlace(
  messengerId: MessengerId,
  config: ConfigPlaceActivity
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    messenger.activity = makeMessengerActivityPlace(messengerId, config, state);
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}

export function completeMessengerActivityPlace(
  messengerId: MessengerId
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    invariant(messenger.activity.type === MessengerActivityType.Place);
    messenger.experience += messenger.activity.experience;
    messenger.activity = makeMessengerActivityGeneration(messengerId, state);
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}

export function levelUpMessenger(messengerId: MessengerId): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    const experience = levelUpExperienceCost(messenger);
    messenger.level += 1;
    messenger.experience -= experience;
    invariant(messenger.experience >= 0);
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}

export function setMessengerUpgrade(
  messengerId: MessengerId,
  config: ConfigMessengerUpgrade
): GameStateReducer {
  return (state) => {
    const messenger = state.messengers[messengerId];
    invariant(messenger.level >= config.levelRequired);
    const money = state.money - config.moneyCost;
    invariant(money >= 0);
    messenger.upgrades = {
      ...messenger.upgrades,
      [config.id]: true,
    };
    return {
      ...state,
      money,
      messengers: setById(messenger, state.messengers),
    };
  };
}
