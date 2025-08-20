import { GameStateReducer } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { randomInt } from "../util/random-int.ts";
import { activityRanges } from "./activity.ts";
import { CONFIG_PLAYER_UPGRADES, ConfigPlayerUpgradeId } from "./config.ts";

export function buyUpgrade(id: ConfigPlayerUpgradeId): GameStateReducer {
  return (state) => {
    const config = CONFIG_PLAYER_UPGRADES[id];
    invariant(state.money >= config.cost);
    return {
      ...state,
      money: state.money - config.cost,
      upgrades: {
        ...state.upgrades,
        [id]: true,
      },
    };
  };
}

export function setActivity(): GameStateReducer {
  return (state) => {
    const { money, duration } = activityRanges(state);
    return {
      ...state,
      activity: {
        startTime: Date.now(),
        duration: randomInt(...duration),
        money: randomInt(...money),
      },
    };
  };
}

export function completeActivity(): GameStateReducer {
  return (state) => {
    const { activity } = state;
    invariant(activity);
    const money = activity.money;
    return {
      ...state,
      activity: null,
      money: state.money + money,
      stats: {
        ...state.stats,
        money_alltime: state.stats.money_alltime + money,
      },
    };
  };
}
