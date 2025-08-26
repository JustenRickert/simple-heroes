import { ConfigMessengerEventId } from "../messenger/config.ts";
import { GameState } from "../types.ts";
import { makeRecord } from "../util/make-record.ts";

export enum ConfigAchievementId {
  FirstMessenger = "First Messenger",

  MilkMoney = "Milk Money",
  TimeForAW2 = "Time for a W2",
  BankAccountMoney = "Bank Account Money",

  FirstEvent = "First Event",
  RegularEventWinner = "Regular Event Winner",
  DowntownChampion = "Downtown Champion",
  MetropolitanContender = "Metropolitan Contender",
}

export type ConfigAchievement = {
  id: ConfigAchievementId;
  flavortext: string;
  condition(state: GameState): boolean;
};

export const CONFIG_ACHIEVEMENT_LIST: ConfigAchievement[] = [
  {
    id: ConfigAchievementId.FirstMessenger,
    flavortext: "Hire your first messenger.",
    condition(state) {
      return Object.keys(state.messengers).length > 0;
    },
  },

  {
    id: ConfigAchievementId.MilkMoney,
    flavortext:
      "Enough money in your pocket to buy some milk to put on the table for the family.",
    condition(state) {
      return state.stats.money_alltime > 100;
    },
  },
  {
    id: ConfigAchievementId.TimeForAW2,
    flavortext:
      "Enough regular earnings for the government to want a peek at the numbers.",
    condition(state) {
      return state.stats.money_alltime > 5e3;
    },
  },
  {
    id: ConfigAchievementId.BankAccountMoney,
    flavortext:
      "Enough dough that a wallet couldn't hold it all. Time to open a bank account.",
    condition(state) {
      return state.stats.money_alltime > 100e3;
    },
  },

  {
    id: ConfigAchievementId.FirstEvent,
    flavortext: "Win your first event.",
    condition(state) {
      return Boolean(
        state.stats.wins[ConfigMessengerEventId.NeighborhoodAlleycat]
      );
    },
  },
  {
    id: ConfigAchievementId.RegularEventWinner,
    flavortext: "Win another event.",
    condition(state) {
      return Boolean(state.stats.wins[ConfigMessengerEventId.UptownAlleycat]);
    },
  },
  {
    id: ConfigAchievementId.DowntownChampion,
    flavortext: `Win the ${ConfigMessengerEventId.DowntownAlleycat} event. The people in their cars sitting in traffic are amazed.`,
    condition(state) {
      return Boolean(state.stats.wins[ConfigMessengerEventId.DowntownAlleycat]);
    },
  },
  {
    id: ConfigAchievementId.MetropolitanContender,
    flavortext: `Win the ${ConfigMessengerEventId.SuburbanGravelGrinder} event. Know the taste of dirt.`,
    condition(state) {
      return Boolean(
        state.stats.wins[ConfigMessengerEventId.SuburbanGravelGrinder]
      );
    },
  },
];

export const CONFIG_ACHIEVEMENTS = makeRecord(CONFIG_ACHIEVEMENT_LIST);
