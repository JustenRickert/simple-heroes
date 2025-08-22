import { makeRecord } from "../util/make-record.ts";

export enum ConfigPlayerUpgradeId {
  JustFaster = "Just Faster",
  AerobicBase = "Aerobic Base",
  IntervalTraining = "Interval Training",

  LargeBackpack = "Large Backpack",
  LargerBackpack = "Larger Backpack",
  MessengerBackpack = "Messenger Backpack",

  Clipboard = "Clipboard",
  FileFolder = "File Folder",
  FileFolderBagInsert = "File Folder Bag Insert",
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
    id: ConfigPlayerUpgradeId.Clipboard,
    cost: 10,
    flavortext: "A tool for taking notes. One more activity queueable.",
  },
  {
    id: ConfigPlayerUpgradeId.FileFolder,
    cost: 100,
    flavortext: "A tool for organizing notes. One more activity queueable.",
  },
  {
    id: ConfigPlayerUpgradeId.FileFolderBagInsert,
    cost: 2.5e3,
    flavortext:
      "A sleeve to hold a file folder in a backpack. One more activity queueable.",
    unlockedBy: [ConfigPlayerUpgradeId.MessengerBackpack],
  },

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
    cost: 5e3,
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
    cost: 5e3,
    flavortext: "A professional messenger backpack for any hauling need.",
    unlockedBy: [ConfigPlayerUpgradeId.LargerBackpack],
    multiplier: {
      money: 1.25,
    },
  },
];

export const CONFIG_PLAYER_UPGRADES = makeRecord<
  ConfigPlayerUpgradeId,
  ConfigPlayerUpgrade
>(CONFIG_PLAYER_UPGRADE_LIST);
