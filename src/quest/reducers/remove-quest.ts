import { HERO_AUTOMATION_NONE } from "../../hero/automation.ts";
import { GameStateReducer, HeroAutomationType, QuestId } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { mapRecordHomomorphic } from "../../util/map-record.ts";
import { removeId } from "../../util/remove-id.ts";

// TODO Do we like this pattern? (I dunno, probably not...)
// function makeGameStateReducer<Args>(
//   reducer: (state: GameState, ...args: Args[]) => GameState
// ): (...args: Args[]) => GameStateReducer {
//   return (...args) =>
//     (state) =>
//       reducer(state, ...args);
// }

// export const removeQuest = makeGameStateReducer((state, questId: QuestId) => {
//   return {
//     ...state,
//     quests: removeId(questId, state.quests),
//   };
// });

export function removeQuest(questId: QuestId): GameStateReducer {
  return (state) => {
    const quest = state.quests[questId];
    invariant(!quest.inProgressHeroId);
    return {
      ...state,
      quests: removeId(questId, state.quests),
      heroes: mapRecordHomomorphic(
        (hero) =>
          hero.automation.type === HeroAutomationType.Quest &&
          hero.automation.questId === questId
            ? {
                ...hero,
                automation: HERO_AUTOMATION_NONE,
              }
            : hero,
        state.heroes
      ),
    };
  };
}
