import { MessengerActivityType } from "../types.ts";
import { makeRecord } from "../util/make-record.ts";

export enum ConfigMessengerMutationId {
  FreakyFast = "Freaky Fast",
  OptimizedGearRatio = "Optimized Gear Ratio",

  Multitasker = "Multitasker",

  Competitiveness = "Competitiveness",

  MoneyHandlingExperience = "Money Handling Experience",
  MoneyCountingTricks = "Money Counting Tricks",
}

export type ConfigMessengerMutation = {
  id: ConfigMessengerMutationId;
  levelRequired: number;
  adder?: {
    eventsQueueable?: number;
  };
  multiplier?: {
    [MessengerActivityType.Event]?: {
      winChance?: number;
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
        winChance: 1.05,
        duration: 0.75,
      },
      [MessengerActivityType.Work]: {
        duration: 0.75,
      },
    },
  },
  {
    id: ConfigMessengerMutationId.OptimizedGearRatio,
    levelRequired: 6,
    multiplier: {
      [MessengerActivityType.Event]: {
        winChance: 1.05,
        duration: 0.75,
      },
      [MessengerActivityType.Work]: {
        duration: 0.75,
      },
    },
  },

  {
    id: ConfigMessengerMutationId.Multitasker,
    levelRequired: 3,
    adder: {
      eventsQueueable: 3,
    },
  },

  {
    id: ConfigMessengerMutationId.Competitiveness,
    levelRequired: 3,
    multiplier: {
      [MessengerActivityType.Event]: {
        winChance: 1.25,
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

export const CONFIG_MESSENGER_MUTATIONS = makeRecord<
  ConfigMessengerMutationId,
  ConfigMessengerMutation
>(CONFIG_MESSENGER_MUTATION_LIST);
