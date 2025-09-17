import { GameStateReducer } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import {
  CONFIG_PLAYER_UPGRADE_LIST,
  ConfigPlayerUpgrade,
} from "./config-upgrade.ts";

export function buyUpgrade(config: ConfigPlayerUpgrade): GameStateReducer {
  return (state) => {
    invariant(!config.cost.gold || state.gold >= config.cost.gold);
    invariant(!config.cost.spirit || state.spirit >= config.cost.spirit);
    return {
      ...state,
      gold: state.gold - (config.cost.gold ?? 0),
      spirit: state.spirit - (config.cost.spirit ?? 0),
      upgrades: {
        ...state.upgrades,
        [config.id]: true,
      },
    };
  };
}

export function tax(): GameStateReducer {
  return (state) => {
    const {
      gold: { base, multiplier },
    } = CONFIG_PLAYER_UPGRADE_LIST.reduce(
      (acc, config) => {
        if (state.upgrades[config.id]) {
          acc.gold.base += config.adder?.gold ?? 0;
          acc.gold.multiplier *= config.multiplier?.gold ?? 1;
        }
        return acc;
      },
      { gold: { base: 0, multiplier: 1 } }
    );
    const gold = Math.round(multiplier * (1 + base));
    console.log("adding %s gold", gold, { base, multiplier });
    return {
      ...state,
      gold: state.gold + gold,
      stats: {
        ...state.stats,
        gold_alltime: state.stats.gold_alltime + gold,
      },
    };
  };
}

// export function setOrQueueActivity(): GameStateReducer {
//   return (state) => {
//     if (state.activity) {
//       const queued = state.activity.queued + 1;
//       invariant(queued <= activityQueueCountMax(state), {
//         queued,
//         max: activityQueueCountMax(state),
//       });
//       return {
//         ...state,
//         activity: {
//           ...state.activity,
//           queued,
//         },
//       };
//     }
//     return {
//       ...state,
//       activity: nextActivity(state),
//     };
//   };
// }

// export function completeActivity(): GameStateReducer {
//   return (state) => {
//     const { activity } = state;
//     invariant(activity);
//     const money = activity.money;
//     const stats = {
//       ...state.stats,
//       money_alltime: state.stats.gold_alltime + money,
//     };
//     return {
//       ...state,
//       activity: nextActivity(state),
//       gold: state.gold + activity.money,
//       stats,
//     };
//   };
// }
