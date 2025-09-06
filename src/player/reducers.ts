import { GameStateReducer } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { ConfigPlayerUpgrade } from "./config-upgrade.ts";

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

export function work(): GameStateReducer {
  return (state) => {
    const money = 1;
    return {
      ...state,
      gold: state.gold + money,
      stats: {
        ...state.stats,
        gold_alltime: state.stats.gold_alltime + money,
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
