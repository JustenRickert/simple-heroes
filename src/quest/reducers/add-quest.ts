import { GameStateReducer, QuestType } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { keys } from "../../util/keys.ts";
import { setById } from "../../util/set-by-id.ts";
import { makeQuest } from "../make-quest.ts";
import { maxQuestCount } from "../max-quest-count.ts";

export function addRandomQuest(type: QuestType): GameStateReducer {
  return (state) => {
    const quest = makeQuest({ type });
    invariant(1 + keys(state.quests).length <= maxQuestCount());
    return {
      ...state,
      quests: setById(quest, state.quests),
    };
  };
}
