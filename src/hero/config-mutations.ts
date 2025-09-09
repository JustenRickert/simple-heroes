import { HeroStateType } from "../types.ts";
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
    [HeroStateType.Battling]?: {
      winChance?: number;
      duration?: number;
    };
    [HeroStateType.Work]?: {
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
      [HeroStateType.Battling]: {
        winChance: 1.05,
        duration: 0.75,
      },
      [HeroStateType.Work]: {
        duration: 0.75,
      },
    },
  },
  {
    id: ConfigMessengerMutationId.OptimizedGearRatio,
    levelRequired: 6,
    multiplier: {
      [HeroStateType.Battling]: {
        winChance: 1.05,
        duration: 0.75,
      },
      [HeroStateType.Work]: {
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
      [HeroStateType.Battling]: {
        winChance: 1.5,
      },
    },
  },

  {
    id: ConfigMessengerMutationId.MoneyHandlingExperience,
    levelRequired: 3,
    multiplier: {
      [HeroStateType.Work]: {
        money: 1.1,
      },
    },
  },
  {
    id: ConfigMessengerMutationId.MoneyCountingTricks,
    levelRequired: 6,
    multiplier: {
      [HeroStateType.Work]: {
        money: 1.1,
      },
    },
  },
];

export const CONFIG_MESSENGER_MUTATIONS = makeRecord<
  ConfigMessengerMutationId,
  ConfigMessengerMutation
>(CONFIG_MESSENGER_MUTATION_LIST);
