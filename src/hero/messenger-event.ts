import { atom } from "jotai";
import { atomFamily } from "jotai/utils";

import { $Heroes, STORE } from "../state/index.ts";
import { GameState, HeroId, HeroStateType } from "../types.ts";
import { chance } from "../util/chance.ts";
import { invariant } from "../util/invariant.ts";
import { ConfigQuestId } from "./config-quests.ts";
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
  configId: ConfigQuestId;
  experience: number;
  won: boolean;
  remainingInterval: number;
};

export type MessengerEventResultDidNotFinish = {
  type: MessengerEventResultType.DidNotFinish;
  configId: ConfigQuestId;
};

export type MessengerEventResult =
  | MessengerEventResultFinish
  | MessengerEventResultDidNotFinish;

export function makeMessengerActivityEventResult(
  messengerId: HeroId,
  state: GameState
): MessengerEventResult {
  const messenger = state.heroes[messengerId];
  invariant(messenger.state.type === HeroStateType.Questing);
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
