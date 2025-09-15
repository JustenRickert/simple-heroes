import { atom } from "jotai";
import { atomFamily } from "jotai/utils";
import { $Hero, $Heroes, $Quest, $Quests, STORE } from "../state/index.ts";
import { Hero, HeroId, Quest, QuestId } from "../types.ts";
import { shallowEquals } from "../util/shallow-equals.ts";
import { battleDuration, battleSuccessProbability } from "./battle.ts";
import { CONFIG_BATTLES } from "./config-battles.ts";

export function questSuccessProbability(hero: Hero, quest: Quest) {
  return (
    quest.battles
      // TODO(?) add separate `remainingQuestSuccessProbability`
      // .filter((battle) => !battle.completed)
      .reduce(
        (p, b) =>
          p * battleSuccessProbability(hero, CONFIG_BATTLES[b.configId]),
        1
      )
  );
}

export const $QuestSuccessProbability = atomFamily(
  ({ heroId, questId }: { heroId: HeroId; questId: QuestId }) =>
    atom((get) => {
      const hero = get($Hero(heroId));
      const quest = get($Quest(questId));
      return questSuccessProbability(hero, quest);
    }),
  shallowEquals
);
$QuestSuccessProbability.setShouldRemove(
  (_, { heroId, questId }) =>
    !(heroId in STORE.get($Heroes)) || !(questId in STORE.get($Quests))
);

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
    !(heroId in STORE.get($Heroes)) || !(questId in STORE.get($Quests))
);
