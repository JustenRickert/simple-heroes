import { GameStateReducer, HeroId, HeroTransientType } from "../../types.ts";
import { chance } from "../../util/chance.ts";
import { copy } from "../../util/copy.ts";
import { deviationInt } from "../../util/deviation-int.ts";
import { fail } from "../../util/fail.ts";
import { invariant } from "../../util/invariant.ts";
import { removeId } from "../../util/remove-id.ts";
import { setById } from "../../util/set-by-id.ts";
import { thru } from "../../util/thru.ts";
import { battleSuccessProbability } from "../battle.ts";
import { CONFIG_BATTLES } from "../config-battles.ts";
import { addGold, addHeroExperience } from "./update-battle.ts";
import {
  setHeroTransientHealing,
  setHeroTransientNothing,
  stepHeroTransientQuesting,
} from "./set-hero-state.ts";
import { mapRecord, mapRecordHomomorphic } from "../../util/map-record.ts";

// function completeQuestSuccess(hero: Hero, quest: Quest): GameStateReducer {
//   const { gold, experience } = quest.battles.reduce(
//     (acc, b) => {
//       const config = CONFIG_BATTLES[b.configId];
//       acc.experience += config.experience;
//       acc.gold += config.gold;
//       return acc;
//     },
//     { experience: 0, gold: 0 }
//   );
//   return pipe(
//     addHeroExperience(hero.id, experience),
//     addGold(gold),
//     setHeroTransientNothing(hero.id),
//     (state) => ({
//       ...state,
//       quests: removeId(quest.id, state.quests),
//     })
//   );
// }

// function completeQuestFailed(hero: Hero, quest: Quest): GameStateReducer {
//   quest = copy(quest);
//   quest.inProgressHeroId = "";
//   return pipe(
//     (state) => ({
//       ...state,
//       quests: setById(quest, state.quests),
//     }),
//     setHeroTransientHealing(hero.id)
//   );
// }

export function completeQuest(heroId: HeroId): GameStateReducer {
  return (state) => {
    const hero = state.heroes[heroId];
    const { transient } = hero;
    invariant(transient.type === HeroTransientType.Questing);
    const quest = state.quests[transient.questId];
    return thru(
      state,
      addGold(quest.reward.gold),
      addHeroExperience(heroId, quest.reward.experience),
      setHeroTransientNothing(heroId),
      (state) => ({
        ...state,
        heroes: mapRecordHomomorphic(
          (hero) => ({
            ...hero,
            automation: {
              ...hero.automation,
              questIdQueue: hero.automation.questIdQueue.filter(
                (id) => id !== quest.id
              ),
            },
          }),
          state.heroes
        ),
        quests: removeId(quest.id, state.quests),
      })
    );
  };
}

export function stepQuest(heroId: HeroId): GameStateReducer {
  return (state) => {
    const hero = state.heroes[heroId];
    const { transient } = hero;
    invariant(transient.type === HeroTransientType.Questing);
    const quest = copy(state.quests[transient.questId] ?? fail());
    const index = quest.battles.findIndex((b) => !b.completed);

    invariant(index !== -1);

    const battle = quest.battles[index];
    const config = CONFIG_BATTLES[battle.configId];

    // Failed the battle
    if (!chance(battleSuccessProbability(hero, config))) {
      quest.inProgressHeroId = "";
      return thru(state, setHeroTransientHealing(heroId), (state) => ({
        ...state,
        quests: setById(quest, state.quests),
      }));
    }

    quest.battles = quest.battles.with(index, {
      ...battle,
      completed: true,
    });
    return thru(
      state,
      addGold(deviationInt(config.gold, 0.125)),
      addHeroExperience(heroId, deviationInt(config.experience, 0.125)),
      stepHeroTransientQuesting(heroId),
      (state) => ({
        ...state,
        quests: setById(quest, state.quests),
      })
    );
  };
}
