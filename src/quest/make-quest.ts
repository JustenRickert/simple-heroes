import { CONFIG_BATTLES } from "../hero/config-battles.ts";
import { Quest, QuestType } from "../types.ts";
import { deviationInt } from "../util/deviation-int.ts";
import { randomInt } from "../util/random-int.ts";
import { range } from "../util/range.ts";
import { sample } from "../util/sample.ts";
import { uniqueId } from "../util/unique-id.ts";
import { CONFIG_QUESTS } from "./config-quests.ts";

export function makeQuest({ type }: { type: QuestType }): Quest {
  const configs = range(randomInt(...CONFIG_QUESTS[type].battleCountRange)).map(
    () => CONFIG_BATTLES[sample(CONFIG_QUESTS[type].battleIds)]
  );
  const gold = deviationInt(
    configs.reduce((gold, c) => gold + c.gold, 0),
    0.25
  );
  const experience = deviationInt(
    0.25 * configs.reduce((experience, c) => experience + c.experience, 0),
    0.25
  );
  return {
    id: `quest-${uniqueId()}`,
    type,
    inProgressHeroId: "",
    battles: configs.map((c) => ({ configId: c.id, completed: false })),
    reward: {
      gold,
      experience,
    },
  };
}
