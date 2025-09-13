import { GameStateReducer } from "../../types.ts";
import { setById } from "../../util/set-by-id.ts";
import { makeQuest } from "../make-quest.ts";

export function addRandomQuest(): GameStateReducer {
  return (state) => {
    const quest = makeQuest();
    return {
      ...state,
      quests: setById(quest, state.quests),
    };
  };
}
