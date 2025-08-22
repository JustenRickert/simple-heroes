import { atom } from "jotai";
import { GameState } from "../types.ts";
import { CONFIG_PLAYER_UPGRADE_LIST, ConfigPlayerUpgradeId } from "./config.ts";
import { $Upgrades } from "../state/index.ts";

export function activityQueueCountMax(state: Pick<GameState, "upgrades">) {
  return [
    state.upgrades[ConfigPlayerUpgradeId.Clipboard],
    state.upgrades[ConfigPlayerUpgradeId.FileFolder],
    state.upgrades[ConfigPlayerUpgradeId.FileFolderBagInsert],
  ].filter(Boolean).length;
}

export const $ActivityQueueCountMax = atom((get) => {
  const upgrades = get($Upgrades);
  return activityQueueCountMax({ upgrades });
});

const DURATION_MIN = 5e3;
const DURATION_MAX = 10e3;
const MONEY_MIN = 5;
const MONEY_MAX = 15;

export function activityRanges(state: GameState) {
  const multiplier = CONFIG_PLAYER_UPGRADE_LIST.reduce(
    (multiplier, config) => {
      if (!state.upgrades[config.id]) return multiplier;
      multiplier.money *= config.multiplier?.money ?? 1;
      multiplier.duration *= config.multiplier?.duration ?? 1;
      return multiplier;
    },
    {
      money: 1,
      duration: 1,
    }
  );

  return {
    money: [
      multiplier.money * MONEY_MIN,
      multiplier.money * MONEY_MAX,
    ] as const,
    duration: [
      multiplier.duration * DURATION_MIN,
      multiplier.duration * DURATION_MAX,
    ] as const,
  };
}
