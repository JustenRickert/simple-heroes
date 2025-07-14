import type {
  ActivityWorking,
  GameState,
  Manifest,
  MessengerId,
} from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setId } from "../../util/set-id.ts";
import { updateId } from "../../util/update-id.ts";
import {
  isActivityTraveling,
  isActivityWorking,
  makeMessengerTravellingActivity,
  makeMessengerWorkingActivity,
} from "../messenger.ts";

export function startMessengerActivity(id: MessengerId, manifest: Manifest) {
  return (state: GameState): GameState => {
    const messenger = state.messengers.find((m) => m.id === id);
    invariant(messenger);
    if (manifest.checkpoints[0] === messenger.location)
      return {
        ...state,
        messengers: updateId(
          id,
          (m) => ({ ...m, activity: makeMessengerWorkingActivity(manifest) }),
          state.messengers
        ),
      };
    return {
      ...state,
      messengers: updateId(
        id,
        (m) => ({
          ...m,
          activity: makeMessengerTravellingActivity({
            from: messenger.location,
            to: manifest.checkpoints[0],
            manifest,
          }),
        }),
        state.messengers
      ),
    };
  };
}

export function advanceMessengerWorkingActivity(messengerId: MessengerId) {
  return (state: GameState): GameState => {
    const messenger = state.messengers.find((m) => m.id === messengerId);
    invariant(messenger && isActivityWorking(messenger.activity));
    const activity: ActivityWorking = {
      ...messenger.activity,
      lastCheckpointIndex: messenger.activity.lastCheckpointIndex + 1,
      lastCheckpointTime: Date.now(),
    };
    const location =
      activity.checkpoints[activity.lastCheckpointIndex] ?? messenger.location;
    return {
      ...state,
      messengers: setId(
        {
          ...messenger,
          location,
          activity,
        },
        state.messengers
      ),
    };
  };
}

export function completeMessengerWorkingActivity(messengerId: MessengerId) {
  return (state: GameState): GameState => {
    const messenger = state.messengers.find((m) => m.id === messengerId);
    invariant(messenger && isActivityWorking(messenger.activity));
    return {
      ...state,
      stats: {
        ...state.stats,
        totalManifestsCompleted: state.stats.totalManifestsCompleted + 1,
        totalPointsCollected: state.stats.totalPointsCollected + 1,
      },
      points: state.points + 1,
      messengers: setId(
        {
          ...messenger,
          experience: messenger.experience + 1,
          stats: {
            totalManifestsCompleted:
              messenger.stats.totalManifestsCompleted + 1,
            totalPointsCollected: messenger.stats.totalPointsCollected + 1,
          },
          activity: null,
        },
        state.messengers
      ),
    };
  };
}

export function completeMessengerTravelingActivity(messengerId: MessengerId) {
  return (state: GameState): GameState => {
    const messenger = state.messengers.find((m) => m.id === messengerId);
    invariant(messenger && isActivityTraveling(messenger.activity));
    const activity = makeMessengerWorkingActivity(messenger.activity.manifest);
    return {
      ...state,
      messengers: setId({ ...messenger, activity }, state.messengers),
    };
  };
}
