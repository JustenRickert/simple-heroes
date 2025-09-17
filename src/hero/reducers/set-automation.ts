import { HeroProgress } from "../../components/Progress.tsx";
import { automationCount, maxAutomations } from "../../player/automation.ts";
import {
  HeroAutomationType,
  GameStateReducer,
  HeroId,
  QuestId,
} from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { ConfigBattle } from "../config-battles.ts";

export function setAutomationQuest(
  heroId: HeroId,
  questId: QuestId
): GameStateReducer {
  return (state) => {
    const hero = { ...state.heroes[heroId] };
    const questIdIndex = hero.automation.questIdQueue.indexOf(questId);
    if (questIdIndex === -1)
      hero.automation = {
        ...hero.automation,
        questIdQueue: [...hero.automation.questIdQueue, questId],
      };
    else
      hero.automation = {
        ...hero.automation,
        questIdQueue: hero.automation.questIdQueue.toSpliced(questIdIndex, 1),
      };
    const heroes = setById(hero, state.heroes);
    invariant(automationCount(state) <= maxAutomations(state), {
      automationCount: automationCount({ heroes }),
      maxAutomations: maxAutomations({ upgrades: state.upgrades }),
    });
    return {
      ...state,
      heroes,
    };
  };
}

export function setAutomationBattle(
  heroId: HeroId,
  config: ConfigBattle
): GameStateReducer {
  return (state) => {
    const hero = { ...state.heroes[heroId] };
    if (hero.automation.battleId === config.id)
      hero.automation = {
        ...hero.automation,
        battleId: "",
      };
    else
      hero.automation = {
        ...hero.automation,
        battleId: config.id,
      };
    const heroes = setById(hero, state.heroes);
    invariant(automationCount(state) <= maxAutomations(state), {
      automationCount: automationCount({ heroes }),
      maxAutomations: maxAutomations({ upgrades: state.upgrades }),
    });
    return {
      ...state,
      heroes,
    };
  };
}
