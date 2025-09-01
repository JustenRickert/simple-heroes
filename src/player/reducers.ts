import { GameState, GameStateReducer } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { randomInt } from "../util/random-int.ts";
import { activityQueueCountMax, activityRanges } from "./activity.ts";
import {
  CONFIG_PLAYER_UPGRADES,
  ConfigPlayerUpgradeId,
} from "./config-upgrade.ts";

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

function nextActivity(state: GameState) {
  if (state.activity?.queued === 0) return null;
  const {
    money: [moneyMin, moneyMax],
    duration: [durationMin, durationMax],
  } = activityRanges(state);
  return {
    startTime: Date.now(),
    duration: randomInt(durationMin, durationMax),
    money: randomInt(moneyMin, moneyMax),
    queued: state.activity?.queued ? state.activity.queued - 1 : 0,
  };
}

export function courier(): GameStateReducer {
  return (state) => {
    const money = 1;
    return {
      ...state,
      money: state.money + money,
      stats: {
        ...state.stats,
        money_alltime: state.stats.money_alltime + money,
      },
    };
  };
}

export function setOrQueueActivity(): GameStateReducer {
  return (state) => {
    if (state.activity) {
      const queued = state.activity.queued + 1;
      invariant(queued <= activityQueueCountMax(state), {
        queued,
        max: activityQueueCountMax(state),
      });
      return {
        ...state,
        activity: {
          ...state.activity,
          queued,
        },
      };
    }
    return {
      ...state,
      activity: nextActivity(state),
    };
  };
}

export function completeActivity(): GameStateReducer {
  return (state) => {
    const { activity } = state;
    invariant(activity);
    const money = activity.money;
    const stats = {
      ...state.stats,
      money_alltime: state.stats.money_alltime + money,
    };
    return {
      ...state,
      activity: nextActivity(state),
      money: state.money + activity.money,
      stats,
    };
  };
}
