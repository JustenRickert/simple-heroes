import { GameStateReducer, Messenger } from "../../types-old.ts";
import { invariant } from "../../util/invariant.ts";
import { buyMessengerCost, makeMessenger } from "../messenger.ts";

export function addRandomMessenger(): GameStateReducer {
  return (state) => {
    const messenger = makeMessenger();
    const cost = buyMessengerCost(state);
    invariant(state.points >= cost);
    return {
      ...state,
      points: state.points - cost,
      messengers: [...state.messengers, messenger],
    };
  };
}
