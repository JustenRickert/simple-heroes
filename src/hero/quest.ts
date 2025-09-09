import { atom } from "jotai";
import { atomFamily } from "jotai/utils";
import { $Hero, $Heroes, $Quest, $QuestBoard, STORE } from "../state/index.ts";
import { Hero, HeroId, Quest, QuestId } from "../types.ts";
import { shallowEquals } from "../util/shallow-equals.ts";
import { battleDuration } from "./battle.ts";
import { CONFIG_BATTLES } from "./config-quests.ts";

export function questDuration(hero: Hero, quest: Quest) {
  return quest.battles.reduce(
    (duration, battle) =>
      duration + battleDuration(hero, CONFIG_BATTLES[battle.configId]),
    0
  );
}

export const $QuestDuration = atomFamily(
  ({ heroId, questId }: { heroId: HeroId; questId: QuestId }) =>
    atom((get) => {
      const hero = get($Hero(heroId));
      const quest = get($Quest(questId));
      return questDuration(hero, quest);
    }),
  shallowEquals
);
$QuestDuration.setShouldRemove(
  (_, { heroId, questId }) =>
    !(heroId in STORE.get($Heroes)) ||
    !STORE.get($QuestBoard).some((q) => q.id === questId)
);
