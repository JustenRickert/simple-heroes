import { GameStateReducer, MessengerId } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { randomInt } from "../../util/random-int.ts";
import { setById } from "../../util/set-by-id.ts";
import { nextMessengerCost } from "../messenger/cost.ts";
import {
  makeMessenger,
  makeMessengerActivityGeneration,
} from "../messenger/make.ts";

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
  const MONEY_LOW = steps * 3;
  const MONEY_HIGH = steps * 7;

  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    const money = state.money + randomInt(MONEY_LOW, MONEY_HIGH);
    messenger.activity = makeMessengerActivityGeneration();
    return {
      ...state,
      money,
      messengers: setById(messenger, state.messengers),
    };
  };
}
