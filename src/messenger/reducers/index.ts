import { identity } from "rxjs";

import {
  GameStateReducer,
  MessengerActivityType,
  MessengerId,
} from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { randomInt } from "../../util/random-int.ts";
import { setById } from "../../util/set-by-id.ts";
import { ConfigMessengerEvent } from "../config.ts";
import { nextMessengerCost } from "../cost.ts";
import { makeMessengerActivityEvent } from "../make-messenger-activity-event.ts";
import { makeMessenger } from "../make.ts";
import { makeMessengerActivityWork } from "../make-messenger-activity-work.ts";

export function buyMessenger(): GameStateReducer {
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

export function stepActivityWork(
  messengerId: MessengerId,
  steps = 1
): GameStateReducer {
  if (steps === 0) return identity;

  // TODO more dynamic money amount
  const MONEY_LOW = steps * 3;
  const MONEY_HIGH = steps * 7;

  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    const money = randomInt(MONEY_LOW, MONEY_HIGH);
    messenger.activity = makeMessengerActivityWork(messengerId, state);
    return {
      ...state,
      money: state.money + money,
      stats: {
        ...state.stats,
        money_alltime: state.stats.money_alltime + money,
      },
      messengers: setById(messenger, state.messengers),
    };
  };
}

export function startMessengerActivityEvent(
  messengerId: MessengerId,
  config: ConfigMessengerEvent
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    messenger.activity = makeMessengerActivityEvent(messengerId, config, state);
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}

export function completeMessengerActivityEvent(
  messengerId: MessengerId
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    invariant(messenger.activity.type === MessengerActivityType.Event);
    messenger.experience += messenger.activity.experience;
    messenger.activity = makeMessengerActivityWork(messengerId, state);
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}
