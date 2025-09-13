import { CONFIG_BATTLE_LIST } from "../hero/config-quests.ts";
import { Quest } from "../types.ts";
import { deviationInt } from "../util/deviation-int.ts";
import { randomInt } from "../util/random-int.ts";
import { range } from "../util/range.ts";
import { sample } from "../util/sample.ts";
import { uniqueId } from "../util/unique-id.ts";

export function makeQuest(): Quest {
  const configs = range(randomInt(3, 7)).map(() => sample(CONFIG_BATTLE_LIST));
  const gold = deviationInt(
    0.2 * configs.reduce((gold, c) => gold + c.gold, 0),
    0.25
  );
  const experience = deviationInt(
    0.2 * configs.reduce((experience, c) => experience + c.experience, 0),
    0.25
  );
  return {
    id: `quest-${uniqueId()}`,
    inProgressHeroId: "",
    battles: configs.map((c) => ({ configId: c.id, completed: false })),
    reward: {
      gold,
      experience,
    },
  };
}
