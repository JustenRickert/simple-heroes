import { atom } from "jotai";
import { atomFamily } from "jotai/utils";

import { $Messengers, STORE } from "../state/index.ts";
import { GameState, MessengerId, MessengerStateType } from "../types.ts";
import { chance } from "../util/chance.ts";
import { invariant } from "../util/invariant.ts";
import { ConfigMessengerEventId } from "./config-events.ts";
import { CONFIG_MESSENGER_MUTATION_LIST } from "./config-mutations.ts";

export function messengerActivityQueueCountMax(
  messengerId: MessengerId,
  state: Pick<GameState, "messengers">
) {
  const messenger = state.messengers[messengerId];
  const addedEventsQueueable = CONFIG_MESSENGER_MUTATION_LIST.filter(
    (config) => messenger.mutations[config.id]
  ).reduce(
    (eventsQueuable, config) =>
      eventsQueuable + (config.adder?.eventsQueueable ?? 0),
    0
  );
  return Math.floor(messenger.level / 5) + addedEventsQueueable;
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

export enum MessengerEventResultType {
  Finish = "FINISH",
  DidNotFinish = "DNF",
}

export type MessengerEventResultFinish = {
  type: MessengerEventResultType.Finish;
  configId: ConfigMessengerEventId;
  experience: number;
  won: boolean;
  remainingInterval: number;
};

export type MessengerEventResultDidNotFinish = {
  type: MessengerEventResultType.DidNotFinish;
  configId: ConfigMessengerEventId;
};

export type MessengerEventResult =
  | MessengerEventResultFinish
  | MessengerEventResultDidNotFinish;

export function makeMessengerActivityEventResult(
  messengerId: MessengerId,
  state: GameState
): MessengerEventResult {
  const messenger = state.messengers[messengerId];
  invariant(messenger.state.type === MessengerStateType.Event);
  const since = Date.now() - messenger.state.startTime;
  const configId = messenger.state.configId;

  if (chance(messenger.state.deathChance)) {
    const result: MessengerEventResultDidNotFinish = {
      type: MessengerEventResultType.DidNotFinish,
      configId,
    };

    return result;
  }

  const won = chance(messenger.state.winChance);
  const experience = messenger.state.experience;
  const duration = messenger.state.duration;
  const result: MessengerEventResult = {
    type: MessengerEventResultType.Finish,
    configId,
    experience,
    remainingInterval: since - duration,
    won,
  };

  return result;
}
