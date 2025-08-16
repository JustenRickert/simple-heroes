import { GameState, Route } from "../types.ts";

export function makeDefaultState(): GameState {
  return {
    money: 0,
    activity: null,
    messengers: {},
    ui: {
      route: Route.Activities,
      selectedMessengerId: "",
    },
  };
}
