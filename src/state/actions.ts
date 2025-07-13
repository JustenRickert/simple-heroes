import type { GameState, MessengerId, Page, Task } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { setId } from "../util/set-id.ts";

export function advanceMessengerTask(messengerId: MessengerId) {
  return (state: GameState): GameState => {
    const messenger = state.messengers.find((m) => m.id === messengerId);
    invariant(messenger && messenger.task);
    const task: Task = {
      ...messenger.task,
      lastCheckpointIndex: messenger.task.lastCheckpointIndex + 1,
      lastCheckpointTime: Date.now(),
    };
    return {
      ...state,
      messengers: setId(
        {
          ...messenger,
          task,
        },
        state.messengers
      ),
    };
  };
}

export function completeMessengerTask(messengerId: MessengerId) {
  return (state: GameState): GameState => {
    const messenger = state.messengers.find((m) => m.id === messengerId);
    invariant(messenger && messenger.task);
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
          task: null,
        },
        state.messengers
      ),
    };
  };
}
