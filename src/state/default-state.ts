import { CONFIG_ACHIEVEMENTS } from "../achievements/config-achievement.ts";
import { CONFIG_PLAYER_UPGRADES } from "../player/config-upgrade.ts";
import { GameState, Route } from "../types.ts";
import { mapRecord } from "../util/map-record.ts";

export function makeDefaultState(): GameState {
  return {
    gold: 0,
    stats: {
      gold_alltime: 0,
    },
    achievements: mapRecord(() => null, CONFIG_ACHIEVEMENTS),
    upgrades: mapRecord(() => false, CONFIG_PLAYER_UPGRADES),
    activity: null,
    heroes: {},
    ui: {
      route: Route.Player,
      selectedMessengerId: "",
    },
  };
}
