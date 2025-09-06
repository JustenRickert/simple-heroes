import { automationCount, maxAutomations } from "../../player/automation.ts";
import { GameStateReducer, HeroId } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { ConfigQuest } from "../config-quests.ts";

export function setAutomation(
  heroId: HeroId,
  config: ConfigQuest
): GameStateReducer {
  return (state) => {
    const hero = { ...state.heroes[heroId] };
    if (hero.automationQuestId === config.id) hero.automationQuestId = "";
    else hero.automationQuestId = config.id;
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
