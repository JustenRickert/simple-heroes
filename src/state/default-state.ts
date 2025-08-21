import { CONFIG_PLAYER_UPGRADES } from "../player/config.ts";
import { GameState, Route } from "../types.ts";
import { mapRecord } from "../util/map-record.ts";

export function makeDefaultState(): GameState {
  return {
    money: 0,
    stats: {
      money_alltime: 0,
    },
    upgrades: mapRecord(() => false, CONFIG_PLAYER_UPGRADES),
    activity: null,
    messengers: {},
    ui: {
      route: Route.Player,
      selectedMessengerId: "",
    },
  };
}
