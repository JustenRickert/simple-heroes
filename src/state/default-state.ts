import { CONFIG_ACHIEVEMENTS } from "../achievements/config.ts";
import { CONFIG_PLAYER_UPGRADES } from "../player/config.ts";
import { GameState, Route } from "../types.ts";
import { mapRecord } from "../util/map-record.ts";

export function makeDefaultState(): GameState {
  return {
    money: 0,
    stats: {
      money_alltime: 0,
      wins: mapRecord(() => null, CONFIG_ACHIEVEMENTS),
    },
    achievements: mapRecord(() => null, CONFIG_ACHIEVEMENTS),
    upgrades: mapRecord(() => false, CONFIG_PLAYER_UPGRADES),
    activity: null,
    messengers: {},
    ui: {
      route: Route.Player,
      selectedMessengerId: "",
    },
  };
}
