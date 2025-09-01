import {
  GameStateReducer,
  MessengerStateType,
  MessengerId,
} from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { mergeRight } from "../../util/merge-right.ts";
import { randomInt } from "../../util/random-int.ts";
import { setById } from "../../util/set-by-id.ts";
import {
  makeMessengerStateWork,
  MESSENGER_ACTIVITY_DURATION_MAX,
} from "../make-messenger-state-work.ts";
import { makeMessenger } from "../make-messenger.ts";
import { messengerNextCost } from "../next-cost.ts";

export function buyMessenger(): GameStateReducer {
  return (state) => {
    const cost = messengerNextCost(state);
    const money = state.money - cost;
    invariant(money >= 0);
    const messenger = makeMessenger();
    return {
      ...state,
      ui: mergeRight(state.ui, { selectedMessengerId: messenger.id }),
      money,
      messengers: setById(messenger, state.messengers),
    };
  };
}

export function completeWork(messengerId: MessengerId): GameStateReducer {
  // TODO more dynamic money amount
  const MONEY_LOW = 3;
  const MONEY_HIGH = 7;

  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    invariant(messenger.state.type === MessengerStateType.Work);
    const since = Date.now() - messenger.state.startTime;
    const steps = Math.max(
      1,
      Math.floor(since / MESSENGER_ACTIVITY_DURATION_MAX)
    );
    const money = randomInt(steps * MONEY_LOW, steps * MONEY_HIGH);
    messenger.state = {
      type: MessengerStateType.Nothing,
      startTime: Date.now(),
    };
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
