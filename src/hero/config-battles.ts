import { makeRecord } from "../util/make-record.ts";

export const MESSENGER_EVENT_WIN_CHANCE_RATE = 0.05; // higher is harder?
export const MESSENGER_EVENT_DEATH_CHANCE_RATE = 0.03; // higher is harder?
export const MESSENGER_DURATION_LEVEL_DIFF_MULTIPLIER = 0.9;
export const MESSENGER_EXPERIENCE_LEVEL_DIFF_MULTIPLIER = 0.9;

export enum ConfigBattleId {
  BasementRat = "Basement Rat",
  ForestBat = "Forest Bat",
  CaveBat = "Cave Bat",
  Thief = "Thief",
  WoodsDog = "Woods Dog",
  ForestWolf = "Forest Wolf",
  CaveBear = "Cave Bear",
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
    id: ConfigBattleId.BasementRat,
    level: 1,
    flavortext: "Someone has rats in their basement.",
    gold: 10,
    experience: 5,
    duration: 10e3,
  },
  {
    id: ConfigBattleId.ForestBat,
    level: 3,
    flavortext:
      "Bat just outside of town. Occasionally invades someone's kitchen.",
    gold: 15,
    experience: 8,
    duration: 12e3,
  },
  {
    id: ConfigBattleId.CaveBat,
    level: 6,
    flavortext: "Bat who don't like being in the kitchen.",
    gold: 21,
    experience: 12,
    duration: 14.5e3,
  },
  {
    id: ConfigBattleId.Thief,
    level: 7,
    flavortext: "A town thief",
    gold: 22,
    experience: 15,
    duration: 15e3,
  },
  {
    id: ConfigBattleId.WoodsDog,
    level: 5,
    flavortext: "Dogs outside city limits. Some have rabies.",
    gold: 20,
    experience: 11,
    duration: 14e3,
  },
  {
    id: ConfigBattleId.ForestWolf,
    level: 8,
    flavortext: "Like an advanced Woods Dog.",
    gold: 25,
    experience: 16,
    duration: 15.5e3,
  },
  {
    id: ConfigBattleId.CaveBear,
    level: 9,
    flavortext: "Vicious creatures. They interfere with commerce.",
    gold: 27,
    experience: 17,
    duration: 16e3,
  },
];

export const CONFIG_BATTLES = makeRecord<ConfigBattleId, ConfigBattle>(
  CONFIG_BATTLE_LIST
);
