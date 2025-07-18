import type { GameState, Manifest, MessengerId } from "../../types.ts";
import { deviationInt } from "../../util/deviation-int.ts";
import { invariant } from "../../util/invariant.ts";
import { setId } from "../../util/set-id.ts";
import { updateId } from "../../util/update-id.ts";
import { CONFIG_CHECKPOINTS } from "../config-checkpoint.ts";
import { makeMessengerManifestingActivity } from "../messenger.ts";

export function startMessengerManifestingActivity(
  id: MessengerId,
  manifest: Manifest
) {
  return (state: GameState): GameState => {
    const messenger = state.messengers.find((m) => m.id === id);
    invariant(messenger && !messenger.activity);
    return {
      ...state,
      messengers: updateId(
        id,
        (m) => ({ ...m, activity: makeMessengerManifestingActivity(manifest) }),
        state.messengers
      ),
    };
  };
}

export function completeMessengerManifestingActivity(id: MessengerId) {
  return (state: GameState): GameState => {
    console.log("calling this id", id, state);
    const messenger = state.messengers.find((m) => m.id === id);
    invariant(messenger && messenger.activity?.__type === "Manifesting");
    const { checkpointId, manifestId } = messenger.activity.reference;
    const checkpoint = state.checkpoints[checkpointId];
    const config = CONFIG_CHECKPOINTS[checkpointId].manifests[manifestId];
    const points = deviationInt(3 * config.level, 0.1); // TODO how many ponits?!
    return {
      ...state,
      stats: {
        ...state.stats,
        totalManifestsCompleted: state.stats.totalManifestsCompleted + 1,
        totalPointsCollected: state.stats.totalPointsCollected + points,
      },
      points: state.points + points,
      checkpoints: {
        ...state.checkpoints,
        [checkpointId]: {
          ...checkpoint,
          culture: checkpoint.culture + 1,
        },
      },
      messengers: setId(
        {
          ...messenger,
          experience: messenger.experience + 1,
          stats: {
            totalManifestsCompleted:
              messenger.stats.totalManifestsCompleted + 1,
            totalPointsCollected: messenger.stats.totalPointsCollected + points,
          },
          activity: null,
        },
        state.messengers
      ),
    };
  };
}

// export function advanceMessengerWorkingActivity(messengerId: MessengerId) {
//   return (state: GameState): GameState => {
//     const messenger = state.messengers.find((m) => m.id === messengerId);
//     invariant(messenger && isActivityWorking(messenger.activity));
//     const activity: ActivityWorking = {
//       ...messenger.activity,
//       lastCheckpointIndex: messenger.activity.lastCheckpointIndex + 1,
//       lastCheckpointTime: Date.now(),
//     };
//     const location =
//       activity.checkpoints[activity.lastCheckpointIndex] ?? messenger.location;
//     return {
//       ...state,
//       messengers: setId(
//         {
//           ...messenger,
//           location,
//           activity,
//         },
//         state.messengers
//       ),
//     };
//   };
// }

// export function completeMessengerWorkingActivity(messengerId: MessengerId) {
//   return (state: GameState): GameState => {
//     const messenger = state.messengers.find((m) => m.id === messengerId);
//     invariant(messenger && isActivityWorking(messenger.activity));
//     const checkpoint = state.checkpoints[messenger.activity.checkpoints[0]];
//     const points = messenger.activity.points;
//     return {
//       ...state,
//       stats: {
//         ...state.stats,
//         totalManifestsCompleted: state.stats.totalManifestsCompleted + 1,
//         totalPointsCollected: state.stats.totalPointsCollected + points,
//       },
//       checkpoints: {
//         ...state.checkpoints,
//         [checkpoint.id]: {
//           ...checkpoint,
//           culture: checkpoint.culture + 1,
//         },
//       },
//       points: state.points + points,
//       messengers: setId(
//         {
//           ...messenger,
//           experience: messenger.experience + 1,
//           stats: {
//             totalManifestsCompleted:
//               messenger.stats.totalManifestsCompleted + 1,
//             totalPointsCollected: messenger.stats.totalPointsCollected + points,
//           },
//           activity: null,
//         },
//         state.messengers
//       ),
//     };
//   };
// }

// export function completeMessengerTravelingActivity(messengerId: MessengerId) {
//   return (state: GameState): GameState => {
//     const messenger = state.messengers.find((m) => m.id === messengerId);
//     invariant(messenger && isActivityTraveling(messenger.activity));
//     const activity = makeMessengerManifestingActivity(
//       messenger.activity.manifest
//     );
//     return {
//       ...state,
//       messengers: setId({ ...messenger, activity }, state.messengers),
//     };
//   };
// }
