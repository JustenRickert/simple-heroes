import { atom } from "jotai";
import { atomFamily } from "jotai/utils";

import { $Messengers, STORE } from "../state/index.ts";
import {
  GameState,
  MessengerId,
  MessengerStateEvent,
  MessengerStateType,
} from "../types.ts";
import { randomFloat } from "../util/random-float.ts";
import { randomInt } from "../util/random-int.ts";
import {
  CONFIG_MESSENGER_EVENTS,
  ConfigMessengerEventId,
  MESSENGER_DURATION_LEVEL_DIFF_MULTIPLIER,
  MESSENGER_EVENT_DEATH_CHANCE_RATE,
  MESSENGER_EVENT_WIN_CHANCE_RATE,
} from "./config-events.ts";
import { CONFIG_MESSENGER_MUTATION_LIST } from "./config-mutations.ts";

// TODO better than gompertz method?
function probability(rate: number, levelDiff: number) {
  if (levelDiff <= 0) {
    return rate ** -(levelDiff - 1);
  }
  return 1 - (1 - rate) ** (levelDiff + 1);
}

export interface EventDetailsMultipliers {
  winChance: number;
  deathChance: number;
  duration: number;
  experience: number;
}

function messengerEventScalars(
  messengerId: MessengerId,
  configId: ConfigMessengerEventId,
  state: Pick<GameState, "messengers">
): EventDetailsMultipliers {
  const messenger = state.messengers[messengerId];
  const config = CONFIG_MESSENGER_EVENTS[configId];
  const { winChance, deathChance } = CONFIG_MESSENGER_MUTATION_LIST.reduce(
    (scalars, config) => {
      scalars.winChance *=
        config.multiplier?.[MessengerStateType.Event]?.winChance ?? 1;
      // TODO scalars.deathChance
      return scalars;
    },
    { winChance: 1, deathChance: 1 }
  );

  const l = messenger.level - config.level;
  return {
    winChance,
    deathChance,
    duration: MESSENGER_DURATION_LEVEL_DIFF_MULTIPLIER ** l,
    experience: Math.ceil(0.8 ** Math.max(0, l)),
  };
}

export interface EventDetails {
  winChance: number;
  deathChance: number;
  duration: readonly [number, number];
  experience: readonly [number, number];
}

// NOTE MUTATIONS NOT APPLIED
function messengerEventDetails(
  messengerId: MessengerId,
  configId: ConfigMessengerEventId,
  state: Pick<GameState, "messengers">
): EventDetails {
  const config = CONFIG_MESSENGER_EVENTS[configId];
  const messenger = state.messengers[messengerId];
  const l = messenger.level - config.level;
  // TODO Is there a better way to calculate `winChanceMultiplier`?
  // `winChanceMultiplier` can bring the probably over 100% or under 0%, which I
  // don't think is error-causing but could maybe be problematic
  const winChance = probability(MESSENGER_EVENT_WIN_CHANCE_RATE, l);
  const deathChance = probability(MESSENGER_EVENT_DEATH_CHANCE_RATE, -l);
  const duration = [config.duration[0], config.duration[1]] as const;
  const experience = [
    config.experience[0],
    Math.ceil(0.8 ** Math.max(0, l) * config.experience[1]),
  ] as const;
  return {
    winChance,
    deathChance,
    duration,
    experience,
  };
}

export const $MessengerEventDetails = atomFamily(
  ({
    messengerId,
    configId,
  }: {
    messengerId: MessengerId;
    configId: ConfigMessengerEventId;
  }) =>
    atom<EventDetails>((get) => {
      const messengers = get($Messengers);
      const details = messengerEventDetails(messengerId, configId, {
        messengers,
      });
      const scalars = messengerEventScalars(messengerId, configId, {
        messengers,
      });
      return {
        winChance: details.winChance * scalars.winChance,
        deathChance: details.deathChance * scalars.deathChance,
        duration: [
          details.duration[0] * scalars.duration,
          details.duration[1] * scalars.duration,
        ],
        experience: [
          details.experience[0] * scalars.experience,
          details.experience[1] * scalars.experience,
        ],
      };
    }),
  (a, b) => a.configId === b.configId && a.messengerId === b.messengerId
);

$MessengerEventDetails.setShouldRemove(
  (_, { messengerId }) => !(messengerId in STORE.get($Messengers))
);

export function makeMessengerStateEvent(
  messengerId: MessengerId,
  configId: ConfigMessengerEventId,
  state: GameState,
  {
    startTime = Date.now(),
    queuedIds = [],
  }: { queuedIds?: ConfigMessengerEventId[]; startTime?: number } = {}
): MessengerStateEvent {
  const { winChance, deathChance, duration, experience } =
    messengerEventDetails(messengerId, configId, state);
  const scalars = messengerEventScalars(messengerId, configId, state);
  return {
    type: MessengerStateType.Event,
    configId: configId,
    startTime,
    winChance: winChance * scalars.winChance,
    deathChance: deathChance * scalars.deathChance,
    duration: randomFloat(...duration) * scalars.duration,
    experience: randomInt(...experience) * scalars.experience,
    queuedIds,
  };
}
