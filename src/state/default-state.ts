import { CONFIG_ACHIEVEMENTS } from "../achievements/config-achievement.ts";
import { CONFIG_PLAYER_UPGRADES } from "../player/config-upgrade.ts";
import { makeQuest } from "../quest/make-quest.ts";
import { GameState, Route } from "../types.ts";
import { makeRecord } from "../util/make-record.ts";
import { mapRecord } from "../util/map-record.ts";

export function makeDefaultState(): GameState {
  return {
    gold: 0,
    spirit: 0,
    stats: {
      gold_alltime: 0,
    },
    achievements: mapRecord(() => null, CONFIG_ACHIEVEMENTS),
    upgrades: mapRecord(() => false, CONFIG_PLAYER_UPGRADES),
    heroes: {},
    ui: {
      route: Route.Player,
      selectedHeroId: "",
    },
    quests: makeRecord([makeQuest(), makeQuest()]),
  };
}
