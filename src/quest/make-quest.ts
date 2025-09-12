import { CONFIG_BATTLE_LIST } from "../hero/config-quests.ts";
import { Quest } from "../types.ts";
import { range } from "../util/range.ts";
import { sample } from "../util/sample.ts";
import { uniqueId } from "../util/unique-id.ts";

export function makeQuest(): Quest {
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
