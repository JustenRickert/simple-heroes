import { atom } from "jotai";
import { atomFamily } from "jotai/utils";

import { $Heroes, STORE } from "../state/index.ts";
import { GameState, HeroId, HeroTransientType } from "../types.ts";
import { chance } from "../util/chance.ts";
import { invariant } from "../util/invariant.ts";
import { ConfigBattleId } from "./config-battles.ts";
import { CONFIG_MESSENGER_MUTATION_LIST } from "./config-mutations.ts";

export function messengerActivityQueueCountMax(
  messengerId: HeroId,
  state: Pick<GameState, "messengers">
) {
  const messenger = state.heroes[messengerId];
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
  (messengerId: HeroId) =>
    atom((get) => {
      const messengers = get($Heroes);
      return messengerActivityQueueCountMax(messengerId, {
        heroes: messengers,
      });
    })
);

$MessengerActivityQueueCountMax.setShouldRemove(
  (_, messengerId) => !(messengerId in STORE.get($Heroes))
);

export enum MessengerEventResultType {
  Finish = "FINISH",
  DidNotFinish = "DNF",
}

export type MessengerEventResultFinish = {
  type: MessengerEventResultType.Finish;
  configId: ConfigBattleId;
  experience: number;
  won: boolean;
  remainingInterval: number;
};

export type MessengerEventResultDidNotFinish = {
  type: MessengerEventResultType.DidNotFinish;
  configId: ConfigBattleId;
};

export type MessengerEventResult =
  | MessengerEventResultFinish
  | MessengerEventResultDidNotFinish;

export function makeMessengerActivityEventResult(
  messengerId: HeroId,
  state: GameState
): MessengerEventResult {
  const messenger = state.heroes[messengerId];
  invariant(messenger.transient.type === HeroTransientType.Battling);
  const since = Date.now() - messenger.transient.startTime;
  const configId = messenger.transient.configId;

  if (chance(messenger.transient.deathChance)) {
    const result: MessengerEventResultDidNotFinish = {
      type: MessengerEventResultType.DidNotFinish,
      configId,
    };

    return result;
  }

  const won = chance(messenger.transient.winChance);
  const experience = messenger.transient.experience;
  const duration = messenger.transient.duration;
  const result: MessengerEventResult = {
    type: MessengerEventResultType.Finish,
    configId,
    experience,
    remainingInterval: since - duration,
    won,
  };

  return result;
}
