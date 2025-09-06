import { makeRecord } from "../util/make-record.ts";

export const MESSENGER_EVENT_WIN_CHANCE_RATE = 0.05; // higher is harder?
export const MESSENGER_EVENT_DEATH_CHANCE_RATE = 0.03; // higher is harder?
export const MESSENGER_DURATION_LEVEL_DIFF_MULTIPLIER = 0.9;
export const MESSENGER_EXPERIENCE_LEVEL_DIFF_MULTIPLIER = 0.9;

export enum ConfigQuestId {
  BasementRats = "Basement Rats",
  ForestBats = "Forest Bats",
  WoodsDogs = "Woods Dogs",
  CaveBears = "Cave Bears",
}

export type ConfigQuest = {
  id: ConfigQuestId;
  level: number;
  flavortext: string;
  money: number;
  experience: number;
  duration: number;
};

export const CONFIG_QUEST_LIST: ConfigQuest[] = [
  {
    id: ConfigQuestId.BasementRats,
    level: 1,
    flavortext: "Someone has rats in their basement.",
    money: 10,
    experience: 5,
    duration: 10e3,
  },
  {
    id: ConfigQuestId.ForestBats,
    level: 3,
    flavortext:
      "Bats just outside of town occasionally invade someone's kitchen.",
    money: 15,
    experience: 8,
    duration: 12e3,
  },
  {
    id: ConfigQuestId.WoodsDogs,
    level: 5,
    flavortext: "Dogs outside city limits. Some have rabies.",
    money: 20,
    experience: 11,
    duration: 14e3,
  },
  {
    id: ConfigQuestId.CaveBears,
    level: 9,
    flavortext: "Vicious creatures. They interfere with commerce.",
    money: 25,
    experience: 13,
    duration: 16e3,
  },
];

export const CONFIG_QUESTS = makeRecord<ConfigQuestId, ConfigQuest>(
  CONFIG_QUEST_LIST
);
