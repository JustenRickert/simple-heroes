import { atom } from "jotai";
import { atomFamily } from "jotai/utils";
import { $Messengers, STORE } from "../state/index.ts";
import {
  GameState,
  GameStateReducer,
  MessengerActivityType,
  MessengerId,
} from "../types.ts";
import { chance } from "../util/chance.ts";
import { invariant } from "../util/invariant.ts";
import { setById } from "../util/set-by-id.ts";
import { ConfigMessengerEvent, ConfigMessengerEventId } from "./config.ts";
import { makeMessengerActivityEvent } from "./make-messenger-activity-event.ts";
import { makeMessengerActivityWork } from "./make-messenger-activity-work.ts";

function messengerActivityQueueCountMax(
  messengerId: MessengerId,
  state: Pick<GameState, "messengers">
) {
  const messenger = state.messengers[messengerId];
  return Math.floor(messenger.level / 5);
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

export function startOrQueueMessengerActivityEvent(
  messengerId: MessengerId,
  config: ConfigMessengerEvent
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    if (messenger.activity.type === MessengerActivityType.Event) {
      messenger.activity.queuedIds.push(config.id);
      invariant(
        messengerActivityQueueCountMax(messengerId, state) >=
          messenger.activity.queuedIds.length,
        {
          max: messengerActivityQueueCountMax(messengerId, state),
          queuedIds: messenger.activity.queuedIds.length,
        }
      );
    } else {
      messenger.activity = makeMessengerActivityEvent(
        messengerId,
        config.id,
        state
      );
    }
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}

export type MessengerActivityEventResult = {
  configId: ConfigMessengerEventId;
  experience: number;
  won: boolean;
  remainingInterval: number;
  queuedResults: {
    configId: ConfigMessengerEventId;
    experience: number;
    won: boolean;
  }[];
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
    queuedResults: [],
  };

  for (const configId of messenger.activity.queuedIds) {
    const activity = makeMessengerActivityEvent(messengerId, configId, state);
    result.remainingInterval -= activity.duration;
    if (result.remainingInterval < 0) break;
    result.queuedResults.push({
      configId,
      experience: activity.experience,
      won: chance(activity.winChance),
    });
  }
  return result;
}

export function reduceMessengerActivityEventResults(
  messengerId: MessengerId,
  result: MessengerActivityEventResult
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    invariant(messenger.activity.type === MessengerActivityType.Event);
    messenger.experience += result.experience;
    for (const queuedResult of result.queuedResults) {
      messenger.experience += queuedResult.experience;
    }
    const [configId, ...queuedIds] = messenger.activity.queuedIds.slice(
      result.queuedResults.length
    );

    if (configId) {
      messenger.activity = makeMessengerActivityEvent(
        messengerId,
        configId,
        state,
        { queuedIds }
      );
    } else {
      // TODO does this trick with passing in a custom `startTime` work?
      messenger.activity = makeMessengerActivityWork(messengerId, state, {
        startTime: Date.now() - result.remainingInterval,
      });
    }

    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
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
