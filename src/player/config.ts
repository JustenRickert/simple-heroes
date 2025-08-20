import { makeRecord } from "../util/make-record.ts";

export enum ConfigPlayerUpgradeId {
  JustFaster = "Just Faster",
  AerobicBase = "Aerobic Base",
  IntervalTraining = "Interval Training",

  LargeBackpack = "Large Backpack",
  LargerBackpack = "Larger Backpack",
  MessengerBackpack = "Messenger Backpack",

  Clipboard = "Clipboard",
}

export type ConfigPlayerUpgrade = {
  id: ConfigPlayerUpgradeId;
  cost: number;
  flavortext: string;
  // TODO should also add (computationally) the reverse `excludes` field to each
  // of these?
  excludedBy?: ConfigPlayerUpgradeId[];
  /**
   * `unlocks` makes the CONFIG_PLAYER_UPGRADES like a DAG (directed acyclic
   * graph)
   */
  unlockedBy?: ConfigPlayerUpgradeId[];
  multiplier?: {
    money?: number;
    duration?: number;
  };
};

export const CONFIG_PLAYER_UPGRADE_LIST: ConfigPlayerUpgrade[] = [
  {
    id: ConfigPlayerUpgradeId.JustFaster,
    cost: 25,
    flavortext: "You just become faster.",
    excludedBy: [ConfigPlayerUpgradeId.LargeBackpack],
    multiplier: {
      duration: 0.75,
    },
  },
  {
    id: ConfigPlayerUpgradeId.AerobicBase,
    cost: 500,
    flavortext:
      "A cultivated aerobic base means you don't slow down after a long day.",
    unlockedBy: [ConfigPlayerUpgradeId.JustFaster],
    multiplier: {
      duration: 0.75,
    },
  },
  {
    id: ConfigPlayerUpgradeId.IntervalTraining,
    cost: 10e3,
    flavortext: "A good exercise routine does wonders.",
    unlockedBy: [ConfigPlayerUpgradeId.AerobicBase],
    multiplier: {
      duration: 0.75,
    },
  },

  {
    id: ConfigPlayerUpgradeId.LargeBackpack,
    cost: 25,
    flavortext: "A large backpack helps to do large deliveries.",
    excludedBy: [ConfigPlayerUpgradeId.JustFaster],
    multiplier: {
      money: 1.25,
    },
  },
  {
    id: ConfigPlayerUpgradeId.LargerBackpack,
    cost: 500,
    flavortext: "A larger backpack helps to do larger deliveries.",
    unlockedBy: [ConfigPlayerUpgradeId.LargeBackpack],
    multiplier: {
      money: 1.25,
    },
  },
  {
    id: ConfigPlayerUpgradeId.MessengerBackpack,
    cost: 10e3,
    flavortext: "A professional messenger backpack for any hauling need.",
    unlockedBy: [ConfigPlayerUpgradeId.LargerBackpack],
    multiplier: {
      money: 1.25,
    },
  },

  {
    id: ConfigPlayerUpgradeId.Clipboard,
    cost: 500,
    flavortext: "A handy tool for taking notes.",
  },
];

export const CONFIG_PLAYER_UPGRADES = makeRecord<
  ConfigPlayerUpgradeId,
  ConfigPlayerUpgrade
>(CONFIG_PLAYER_UPGRADE_LIST);
