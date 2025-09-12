import { atom } from "jotai";
import { atomFamily } from "jotai/utils";
import { $Hero, $Heroes, STORE } from "../state/index.ts";
import { Hero, HeroId, HeroTransientType } from "../types.ts";
import { probability } from "../util/probability.ts";
import { shallowEquals } from "../util/shallow-equals.ts";
import { ConfigBattle } from "./config-quests.ts";

export function battleSuccessProbability(hero: Hero, config: ConfigBattle) {
  const dl = hero.level - config.level;
  const p = probability(0.85, dl > 0 ? (1 / 2) * dl : dl);
  if (p > 0.99) return 1;
  return p;
}

export const $BattleSuccessProbability = atomFamily(
  ({ heroId, config }: { heroId: HeroId; config: ConfigBattle }) =>
    atom((get) => {
      const hero = get($Hero(heroId));
      return battleSuccessProbability(hero, config);
    }),
  (a, b) => a.config.id === b.config.id && a.heroId === b.heroId
);

$BattleSuccessProbability.setShouldRemove(
  (_, { heroId }) => !(heroId in STORE.get($Heroes))
);

export function battleDuration(hero: Hero, config: ConfigBattle) {
  const dl = hero.level - config.level;
  const scalar = dl > 0 ? 0.95 ** dl : 1.05 ** -dl;
  return scalar * config.duration;
}

export const $BattleDuration = atomFamily(
  ({ heroId, config }: { heroId: HeroId; config: ConfigBattle }) =>
    atom((get) => {
      const hero = get($Hero(heroId));
      return battleDuration(hero, config);
    }),
  shallowEquals
);

$BattleSuccessProbability.setShouldRemove(
  (_, { heroId }) => !(heroId in STORE.get($Heroes))
);
