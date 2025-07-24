import { GameStateReducer, Messenger } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { buyAnotherMessengerCost, makeMessenger } from "../messenger.ts";

export function addRandomMessenger(): GameStateReducer {
  return (state) => {
    const messenger = makeMessenger();
    const cost = buyAnotherMessengerCost(state);
    invariant(state.points >= cost);
    return {
      ...state,
      points: state.points - cost,
      messengers: [...state.messengers, messenger],
    };
  };
}
