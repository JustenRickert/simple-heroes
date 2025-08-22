import { MessengerActivityType } from "../types.ts";
import { makeRecord } from "../util/make-record.ts";

export enum ConfigMessengerEventId {
  NeighborhoodAlleycat = "Neighborhood Alleycat",
  UptownAlleycat = "Uptown Alleycat",
  DowntownAlleycat = "Downtown Alleycat",
  SuburbanGravelGrinder = "Suburban Gravel Grinder",
}

export type ConfigMessengerEvent = {
  id: ConfigMessengerEventId;
  level: number;
  experience: [number, number];
  duration: [number, number];
};

export const CONFIG_MESSENGER_EVENT_LIST: ConfigMessengerEvent[] = [
  {
    id: ConfigMessengerEventId.NeighborhoodAlleycat,
    level: 1,
    experience: [5, 10],
    duration: [15e3, 25e3],
  },
  {
    id: ConfigMessengerEventId.UptownAlleycat,
    level: 5,
    experience: [10, 15],
    duration: [20e3, 30e3],
  },
  {
    id: ConfigMessengerEventId.DowntownAlleycat,
    level: 10,
    experience: [15, 20],
    duration: [25e3, 35e3],
  },
  {
    id: ConfigMessengerEventId.SuburbanGravelGrinder,
    level: 15,
    experience: [25, 30],
    duration: [30e3, 40e3],
  },
];

export const CONFIG_MESSENGER_EVENTS = makeRecord(CONFIG_MESSENGER_EVENT_LIST);

export enum ConfigMessengerMutationId {
  FreakyFast = "Freaky Fast",
  OptimizedGearRatio = "Optimized Gear Ratio",

  MoneyHandlingExperience = "Money Handling Experience",
  MoneyCountingTricks = "Money Counting Tricks",
}

export type ConfigMessengerMutation = {
  id: ConfigMessengerMutationId;
  levelRequired: number;
  multiplier?: {
    [MessengerActivityType.Event]?: {
      duration?: number;
    };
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
      [MessengerActivityType.Event]: {
        duration: 0.8,
      },
      [MessengerActivityType.Work]: {
        duration: 0.9,
      },
    },
  },
  {
    id: ConfigMessengerMutationId.OptimizedGearRatio,
    levelRequired: 6,
    multiplier: {
      [MessengerActivityType.Event]: {
        duration: 0.8,
      },
      [MessengerActivityType.Work]: {
        duration: 0.9,
      },
    },
  },

  {
    id: ConfigMessengerMutationId.MoneyHandlingExperience,
    levelRequired: 3,
    multiplier: {
      [MessengerActivityType.Work]: {
        money: 1.1,
      },
    },
  },
  {
    id: ConfigMessengerMutationId.MoneyCountingTricks,
    levelRequired: 6,
    multiplier: {
      [MessengerActivityType.Work]: {
        money: 1.1,
      },
    },
  },
];

export const CONFIG_MESSENGER_MUTATIONS = makeRecord(
  CONFIG_MESSENGER_MUTATION_LIST
);
