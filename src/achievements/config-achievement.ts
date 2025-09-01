import { ConfigQuestId } from "../messenger/config-events.ts";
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
  description: string;
  flavortext?: string;
  condition(state: GameState): boolean;
};

export const CONFIG_ACHIEVEMENT_LIST: ConfigAchievement[] = [
  // {
  //   id: ConfigAchievementId.FirstMessenger,
  //   description: "Hire your first messenger.",
  //   condition(state) {
  //     return Object.keys(state.messengers).length > 0;
  //   },
  // },
  // {
  //   id: ConfigAchievementId.MilkMoney,
  //   description: "Earn $100.",
  //   flavortext: "Enough money to put some milk on the family table.",
  //   condition(state) {
  //     return state.stats.gold_alltime > 100;
  //   },
  // },
  // {
  //   id: ConfigAchievementId.TimeForAW2,
  //   description: "Earn $5,000.",
  //   flavortext:
  //     "Enough regular earnings for the government to want a peek at the numbers.",
  //   condition(state) {
  //     return state.stats.gold_alltime > 5e3;
  //   },
  // },
  // {
  //   id: ConfigAchievementId.BankAccountMoney,
  //   description: "Earn $100,000.",
  //   flavortext:
  //     "Enough dough that a wallet couldn't hold it all. Time to open a bank account.",
  //   condition(state) {
  //     return state.stats.gold_alltime > 100e3;
  //   },
  // },
  // {
  //   id: ConfigAchievementId.FirstEvent,
  //   description: "Win your first event.",
  //   condition(state) {
  //     return Object.values(state.messengers).some(
  //       (m) => m.events[ConfigQuestId.NeighborhoodAlleycat].wins > 0
  //     );
  //   },
  // },
  // {
  //   id: ConfigAchievementId.RegularEventWinner,
  //   description: `Win the ${ConfigQuestId.UptownAlleycat}.`,
  //   condition(state) {
  //     return Object.values(state.messengers).some(
  //       (m) => m.events[ConfigQuestId.UptownAlleycat].wins > 0
  //     );
  //   },
  // },
  // {
  //   id: ConfigAchievementId.DowntownChampion,
  //   description: `Win the ${ConfigQuestId.DowntownAlleycat} event.`,
  //   flavortext: "The people in their cars sitting in traffic are amazed.",
  //   condition(state) {
  //     return Object.values(state.messengers).some(
  //       (m) => m.events[ConfigQuestId.DowntownAlleycat].wins > 0
  //     );
  //   },
  // },
  // {
  //   id: ConfigAchievementId.MetropolitanContender,
  //   description: `Win the ${ConfigQuestId.SuburbanGravelGrinder} event.`,
  //   flavortext: "Know the taste of dirt.",
  //   condition(state) {
  //     return Object.values(state.messengers).some(
  //       (m) => m.events[ConfigQuestId.SuburbanGravelGrinder].wins > 0
  //     );
  //   },
  // },
];

export const CONFIG_ACHIEVEMENTS = makeRecord(CONFIG_ACHIEVEMENT_LIST);
