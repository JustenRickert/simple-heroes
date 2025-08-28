import { atom } from "jotai";
import { atomFamily } from "jotai/utils";

import { $Messengers, STORE } from "../state/index.ts";
import {
  GameState,
  MessengerActivityEvent,
  MessengerActivityType,
  MessengerId,
} from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { gompertz } from "../util/logistic.ts";
import { randomFloat } from "../util/random-float.ts";
import { randomInt } from "../util/random-int.ts";
import {
  CONFIG_MESSENGER_EVENTS,
  ConfigMessengerEventId,
} from "./config-events.ts";
import { CONFIG_MESSENGER_MUTATION_LIST } from "./config-mutations.ts";

function messengerActivityEventDetails(
  messengerId: MessengerId,
  configId: ConfigMessengerEventId,
  state: Pick<GameState, "messengers">
) {
  const config = CONFIG_MESSENGER_EVENTS[configId];
  const messenger = state.messengers[messengerId];
  const winChanceMultiplier = CONFIG_MESSENGER_MUTATION_LIST.reduce(
    (winChanceMultiplier, config) => {
      const multiplier =
        config.multiplier?.[MessengerActivityType.Event]?.winChance;
      if (!messenger.mutations[config.id] || !multiplier)
        return winChanceMultiplier;
      invariant(multiplier > 1);
      return winChanceMultiplier * multiplier;
    },
    1
  );
  const l = messenger.level - config.level;
  const winChance = winChanceMultiplier * gompertz(-15, 0.06, -l);
  const duration = [
    0.85 ** l * config.duration[0],
    0.85 ** l * config.duration[1],
  ] as const;
  const experience = [
    Math.ceil(0.8 ** Math.max(0, l) * config.experience[0]),
    Math.ceil(0.8 ** Math.max(0, l) * config.experience[1]),
  ] as const;
  return {
    winChance,
    duration,
    experience,
  };
}

export const $MessengerActivityEventDetails = atomFamily(
  ({
    messengerId,
    configId,
  }: {
    messengerId: MessengerId;
    configId: ConfigMessengerEventId;
  }) =>
    atom((get) => {
      const messengers = get($Messengers);
      return messengerActivityEventDetails(messengerId, configId, {
        messengers,
      });
    }),
  (a, b) => a.configId === b.configId && a.messengerId === b.messengerId
);

$MessengerActivityEventDetails.setShouldRemove(
  (_, { messengerId }) => !(messengerId in STORE.get($Messengers))
);

export function makeMessengerActivityEvent(
  messengerId: MessengerId,
  configId: ConfigMessengerEventId,
  state: GameState,
  {
    startTime = Date.now(),
    queuedIds = [],
  }: { queuedIds?: ConfigMessengerEventId[]; startTime?: number } = {}
): MessengerActivityEvent {
  const { winChance, duration, experience } = messengerActivityEventDetails(
    messengerId,
    configId,
    state
  );
  return {
    type: MessengerActivityType.Event,
    configId: configId,
    startTime,
    winChance,
    duration: randomFloat(...duration),
    experience: randomInt(...experience),
    queuedIds,
  };
}
