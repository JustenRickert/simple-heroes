import { makeRecord } from "../util/make-record.ts";

export const MESSENGER_EVENT_WIN_CHANCE_RATE = 0.05; // higher is harder?
export const MESSENGER_EVENT_DEATH_CHANCE_RATE = 0.03; // higher is harder?
export const MESSENGER_DURATION_LEVEL_DIFF_MULTIPLIER = 0.9;
export const MESSENGER_EXPERIENCE_LEVEL_DIFF_MULTIPLIER = 0.9;

export enum ConfigQuestId {
  BasementRats = "Basement Rats",
}

export type ConfigQuest = {
  id: ConfigQuestId;
  level: number;
  flavortext: string;
  money: number;
  experience: number;
  duration: number;
};

// function cost(config: ConfigHeroQuestInput) {
//   const BASE = 10;
//   const RATE = 5;
//   return Math.floor(BASE + RATE * config.level);
// }

// function experienceRange(config: ConfigHeroQuestInput): [number, number] {
//   const BASE = 2;
//   const RATE = 3;
//   const min = BASE + RATE * config.level;
//   return [Math.ceil(min), Math.ceil(1.2 * min)];
// }

// function durationRange(config: ConfigHeroQuestInput): [number, number] {
//   const BASE = 5e3;
//   const RATE = 5e3;
//   const min = BASE + RATE * config.level;
//   return [min, 1.2 * min];
// }

// const CONFIG_MESSENGER_EVENT_INPUT_LIST: ConfigHeroQuestInput[] = [
// {
//   id: ConfigHeroQuestId.NewspaperDelivery,
//   level: 1,
//   deathChance: 0,
// },
// {
//   id: ConfigHeroQuestId.NeighborhoodAlleycat,
//   level: 1,
//   deathChance: 0,
// },
// {
//   id: ConfigHeroQuestId.NeighborhoodAlleycat,
//   level: 1,
// },
// {
//   id: ConfigHeroQuestId.UptownAlleycat,
//   level: 2,
//   unlockedByWinning: [ConfigHeroQuestId.NeighborhoodAlleycat],
// },
// {
//   id: ConfigHeroQuestId.DowntownAlleycat,
//   level: 3,
//   unlockedByWinning: [ConfigHeroQuestId.UptownAlleycat],
// },
// {
//   id: ConfigHeroQuestId.SuburbanGravelGrinder,
//   level: 4,
//   unlockedByWinning: [ConfigHeroQuestId.DowntownAlleycat],
// },
// {
//   id: ConfigHeroQuestId.DowntownDeathspin,
//   level: 8,
//   unlockedByWinning: [ConfigHeroQuestId.DowntownAlleycat],
// },
// ];

export const CONFIG_QUEST_LIST: ConfigQuest[] = [
  {
    id: ConfigQuestId.BasementRats,
    level: 1,
    flavortext: "Someone has rats in their basement.",
    money: 10,
    experience: 5,
    duration: 10e3,
  },
];

export const CONFIG_QUESTS = makeRecord<ConfigQuestId, ConfigQuest>(
  CONFIG_QUEST_LIST
);
