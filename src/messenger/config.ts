import { MessengerActivityType } from "../types.ts";
import { makeRecord } from "../util/make-record.ts";

export enum ConfigMessengerEventId {
  NeighborhoodAlleycat = "Neighborhood Alleycat",
  UptownAlleycat = "Uptown Alleycat",
  DowntownAlleycat = "Downtown Alleycat",
}

export type ConfigMessengerEvent = {
  id: ConfigMessengerEventId;
  level: number;
  experience: [number, number];
  duration: [number, number];
};

export const CONFIG_MESSENGER_ACTIVITY_LIST: ConfigMessengerEvent[] = [
  {
    id: ConfigMessengerEventId.NeighborhoodAlleycat,
    level: 1,
    experience: [5, 10],
    duration: [15e3, 30e3],
  },
  {
    id: ConfigMessengerEventId.UptownAlleycat,
    level: 2,
    experience: [10, 15],
    duration: [20e3, 35e3],
  },
  {
    id: ConfigMessengerEventId.DowntownAlleycat,
    level: 3,
    experience: [15, 20],
    duration: [25e3, 40e3],
  },
];

export const CONFIG_MESSENGER_ACTIVITIES = makeRecord(
  CONFIG_MESSENGER_ACTIVITY_LIST
);

export enum ConfigMessengerMutationId {
  FreakyFast = "Freaky Fast",
}

export type ConfigMessengerMutation = {
  id: ConfigMessengerMutationId;
  levelRequired: number;
  multiplier?: {
    [MessengerActivityType.Work]?: {
      duration?: number;
      money?: number;
    };
  };
};

export const CONFIG_MESSENGER_MUTATION_LIST: ConfigMessengerMutation[] = [
  {
    id: ConfigMessengerMutationId.FreakyFast,
    levelRequired: 3,
    multiplier: {
      [MessengerActivityType.Work]: {
        duration: 0.9,
      },
    },
  },
];

export const CONFIG_MESSENGER_MUTATIONS = makeRecord(
  CONFIG_MESSENGER_MUTATION_LIST
);
