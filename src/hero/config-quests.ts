import { makeRecord } from "../util/make-record.ts";

export const MESSENGER_EVENT_WIN_CHANCE_RATE = 0.05; // higher is harder?
export const MESSENGER_EVENT_DEATH_CHANCE_RATE = 0.03; // higher is harder?
export const MESSENGER_DURATION_LEVEL_DIFF_MULTIPLIER = 0.9;
export const MESSENGER_EXPERIENCE_LEVEL_DIFF_MULTIPLIER = 0.9;

export enum ConfigBattleId {
  BasementRats = "Basement Rats",
  ForestBats = "Forest Bats",
  WoodsDogs = "Woods Dogs",
  CaveBears = "Cave Bears",
}

export type ConfigBattle = {
  id: ConfigBattleId;
  level: number;
  flavortext: string;
  gold: number;
  experience: number;
  duration: number;
};

export const CONFIG_BATTLE_LIST: ConfigBattle[] = [
  {
    id: ConfigBattleId.BasementRats,
    level: 1,
    flavortext: "Someone has rats in their basement.",
    gold: 10,
    experience: 5,
    duration: 10e3,
  },
  {
    id: ConfigBattleId.ForestBats,
    level: 3,
    flavortext:
      "Bats just outside of town occasionally invade someone's kitchen.",
    gold: 15,
    experience: 8,
    duration: 12e3,
  },
  {
    id: ConfigBattleId.WoodsDogs,
    level: 5,
    flavortext: "Dogs outside city limits. Some have rabies.",
    gold: 20,
    experience: 11,
    duration: 14e3,
  },
  {
    id: ConfigBattleId.CaveBears,
    level: 9,
    flavortext: "Vicious creatures. They interfere with commerce.",
    gold: 30,
    experience: 13,
    duration: 16e3,
  },
];

export const CONFIG_BATTLES = makeRecord<ConfigBattleId, ConfigBattle>(
  CONFIG_BATTLE_LIST
);
