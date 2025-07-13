import type { GameState, MessengerId, Page, Working } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { setId } from "../util/set-id.ts";
import {
  isTravellingActivity,
  isWorkingActivity,
  makeMessengerWorkingActivity,
} from "./messenger.ts";

export function advanceMessengerWorkingActivity(messengerId: MessengerId) {
  return (state: GameState): GameState => {
    const messenger = state.messengers.find((m) => m.id === messengerId);
    invariant(messenger && isWorkingActivity(messenger.activity));
    const activity: Working = {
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
    invariant(messenger && isWorkingActivity(messenger.activity));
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
    invariant(messenger && isTravellingActivity(messenger.activity));
    const activity = makeMessengerWorkingActivity(messenger.activity.manifest);
    return {
      ...state,
      messengers: setId({ ...messenger, activity }, state.messengers),
    };
  };
}
