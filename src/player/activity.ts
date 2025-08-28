import { atom } from "jotai";

import { $Upgrades } from "../state/index.ts";
import { GameState } from "../types.ts";
import { CONFIG_PLAYER_UPGRADE_LIST } from "./config-upgrade.ts";

export function activityQueueCountMax(state: Pick<GameState, "upgrades">) {
  return CONFIG_PLAYER_UPGRADE_LIST.filter(
    (config) => state.upgrades[config.id]
  ).reduce(
    (activitiesQueueable, config) =>
      activitiesQueueable + (config.activitiesQueueable ?? 0),
    0
  );
}

export const $ActivityQueueCountMax = atom((get) => {
  const upgrades = get($Upgrades);
  return activityQueueCountMax({ upgrades });
});

const DURATION_MIN = 5e3;
const DURATION_MAX = 10e3;
const MONEY_MIN = 5;
const MONEY_MAX = 10;

export function activityRanges(state: GameState) {
  const multiplier = CONFIG_PLAYER_UPGRADE_LIST.reduce(
    (multiplier, config) => {
      if (!state.upgrades[config.id]) return multiplier;
      multiplier.duration *= config.multiplier?.duration ?? 1;
      multiplier.durationMax *= config.multiplier?.durationMax ?? 1;
      multiplier.money *= config.multiplier?.money ?? 1;
      multiplier.moneyMax *= config.multiplier?.moneyMax ?? 1;
      return multiplier;
    },
    {
      duration: 1,
      durationMax: 1,
      money: 1,
      moneyMax: 1,
    }
  );

  return {
    duration: [
      multiplier.duration * DURATION_MIN,
      multiplier.duration * DURATION_MAX,
    ] as const,
    money: [
      multiplier.money * MONEY_MIN,
      multiplier.money * multiplier.moneyMax * MONEY_MAX,
    ] as const,
  };
}
