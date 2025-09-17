import { atom } from "jotai";
import { GameState } from "../types.ts";
import { CONFIG_PLAYER_UPGRADE_LIST } from "./config-upgrade.ts";
import { $Heroes, $Upgrades } from "../state/index.ts";
import { values } from "../util/values.ts";

/**
 * TODO I don't think that I like this :/ ._. T_T I dunno what to do
 */
export function maxAutomations(state: Pick<GameState, "upgrades">) {
  return Infinity;
  return CONFIG_PLAYER_UPGRADE_LIST.reduce((maxAutomations, config) => {
    if (!state.upgrades[config.id] || !config.automations)
      return maxAutomations;
    return maxAutomations + config.automations;
  }, 0);
}

export const $MaxAutomations = atom((get) => {
  const upgrades = get($Upgrades);
  return maxAutomations({ upgrades });
});

export function automationCount({ heroes }: Pick<GameState, "heroes">) {
  return values(heroes).reduce(
    (count, h) =>
      count +
      h.automation.questIdQueue.length +
      (h.automation.battleId ? 1 : 0),
    0
  );
}

export const $AutomationCount = atom((get) => {
  const heroes = get($Heroes);
  return automationCount({ heroes });
});
