import { atom } from "jotai";
import { atomFamily } from "jotai/utils";
import { ConfigQuest } from "../hero/config-quests.ts";
import { $Heroes, STORE } from "../state/index.ts";
import { GameState, HeroId } from "../types.ts";
import { probability } from "../util/probability.ts";

export function questSuccessProbability(
  heroId: HeroId,
  config: ConfigQuest,
  state: Pick<GameState, "heroes">
) {
  const hero = state.heroes[heroId];
  const dl = hero.level - config.level;
  const p = probability(0.85, dl > 0 ? (1 / 2) * dl : dl);
  if (p > 0.99) return 1;
  return p;
}

export const $QuestSuccessProbability = atomFamily(
  ({ heroId, config }: { heroId: HeroId; config: ConfigQuest }) =>
    atom((get) => {
      const heroes = get($Heroes);
      return questSuccessProbability(heroId, config, {
        heroes,
      });
    }),
  (a, b) => a.config.id === b.config.id && a.heroId === b.heroId
);

$QuestSuccessProbability.setShouldRemove(
  (_, { heroId }) => !(heroId in STORE.get($Heroes))
);
