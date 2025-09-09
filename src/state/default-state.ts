import { CONFIG_ACHIEVEMENTS } from "../achievements/config-achievement.ts";
import { CONFIG_BATTLE_LIST } from "../hero/config-quests.ts";
import { CONFIG_PLAYER_UPGRADES } from "../player/config-upgrade.ts";
import { GameState, Quest, Route } from "../types.ts";
import { mapRecord } from "../util/map-record.ts";
import { range } from "../util/range.ts";
import { sample } from "../util/sample.ts";
import { uniqueId } from "../util/unique-id.ts";

function makeQuest(): Quest {
  const battles: Quest["battles"] = [];
  range(5).forEach(() => {
    battles.push({ configId: sample(CONFIG_BATTLE_LIST).id });
  });
  return {
    id: `quest-${uniqueId()}`,
    inProgressHeroId: "",
    battles,
  };
}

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
    questBoard: [makeQuest(), makeQuest()],
  };
}
