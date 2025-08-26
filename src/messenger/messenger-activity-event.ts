import { atom } from "jotai";
import { atomFamily } from "jotai/utils";

import { $Messengers, STORE } from "../state/index.ts";
import {
  GameState,
  GameStateReducer,
  MessengerActivityType,
  MessengerId,
  StatWins,
} from "../types.ts";
import { chance } from "../util/chance.ts";
import { invariant } from "../util/invariant.ts";
import { setById } from "../util/set-by-id.ts";
import { ConfigMessengerEventId } from "./config.ts";
import { makeMessengerActivityEvent } from "./make-messenger-activity-event.ts";
import { makeMessengerActivityWork } from "./make-messenger-activity-work.ts";

export function messengerActivityQueueCountMax(
  messengerId: MessengerId,
  state: Pick<GameState, "messengers">
) {
  const messenger = state.messengers[messengerId];
  return Math.floor(messenger.level / 3);
}

export const $MessengerActivityQueueCountMax = atomFamily(
  (messengerId: MessengerId) =>
    atom((get) => {
      const messengers = get($Messengers);
      return messengerActivityQueueCountMax(messengerId, { messengers });
    })
);

$MessengerActivityQueueCountMax.setShouldRemove(
  (_, messengerId) => !(messengerId in STORE.get($Messengers))
);

export type MessengerActivityEventResult = {
  configId: ConfigMessengerEventId;
  experience: number;
  won: boolean;
  remainingInterval: number;
};

export function makeMessengerActivityEventResult(
  messengerId: MessengerId,
  state: GameState
): MessengerActivityEventResult {
  const messenger = state.messengers[messengerId];
  invariant(messenger.activity.type === MessengerActivityType.Event);
  const since = Date.now() - messenger.activity.startTime;
  const result: MessengerActivityEventResult = {
    configId: messenger.activity.configId,
    experience: messenger.activity.experience,
    remainingInterval: since - messenger.activity.duration,
    won: chance(messenger.activity.winChance),
  };

  return result;
}

export function reduceMessengerActivityEventResult(
  messengerId: MessengerId,
  result: MessengerActivityEventResult
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    invariant(messenger.activity.type === MessengerActivityType.Event);
    messenger.experience += result.experience;

    if (messenger.activity.queuedIds.length) {
      const [configId, ...queuedIds] = messenger.activity.queuedIds;
      messenger.activity = makeMessengerActivityEvent(
        messengerId,
        configId,
        state,
        { queuedIds, startTime: Date.now() - result.remainingInterval }
      );
    } else {
      messenger.activity = makeMessengerActivityWork(messengerId, state, {
        startTime: Date.now() - result.remainingInterval,
      });
    }

    state = {
      ...state,
      messengers: setById(messenger, state.messengers),
    };

    if (result.won) {
      const statWins: StatWins = state.stats.wins[result.configId] ?? {
        id: result.configId,
        timestamp_firstTime: Date.now(),
        count: 0,
      };
      statWins.count++;
      state.stats = {
        ...state.stats,
        wins: setById(statWins, state.stats.wins),
      };
    }

    return state;
  };
}

// export function stepMessengerActivityEvent(
//   messengerId: MessengerId
// ): GameStateReducer {
//   return (state) => {
//     const messenger = { ...state.messengers[messengerId] };
//     invariant(messenger.activity.type === MessengerActivityType.Event);
//     messenger.experience += messenger.activity.experience;

//     if (messenger.activity.queuedIds.length) {
//       const [configId, ...queuedIds] = messenger.activity.queuedIds;
//       messenger.activity = makeMessengerActivityEvent(
//         messengerId,
//         configId,
//         state,
//         { queuedIds }
//       );
//     } else {
//       messenger.activity = makeMessengerActivityWork(messengerId, state);
//     }

//     return {
//       ...state,
//       messengers: setById(messenger, state.messengers),
//     };
//   };
// }
