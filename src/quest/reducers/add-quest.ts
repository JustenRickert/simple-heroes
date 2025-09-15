import { GameStateReducer, QuestType } from "../../types.ts";
import { setById } from "../../util/set-by-id.ts";
import { makeQuest } from "../make-quest.ts";

export function addRandomQuest(type: QuestType): GameStateReducer {
  return (state) => {
    const quest = makeQuest({ type });
    return {
      ...state,
      quests: setById(quest, state.quests),
    };
  };
}
