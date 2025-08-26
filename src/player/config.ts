import { makeRecord } from "../util/make-record.ts";

export enum ConfigPlayerUpgradeId {
  JustFaster = "Just Faster",
  AerobicBase = "Aerobic Base",
  IntervalTraining = "Interval Training",

  LargeBackpack = "Large Backpack",
  LargerBackpack = "Larger Backpack",
  MessengerBackpack = "Messenger Backpack",
  Racks = "Bicycle Racks",
  PorteurPack = "Porteur Pack",

  Clipboard = "Clipboard",
  FileFolder = "File Folder",
  FeedBag = "Feed Bag",
  CityMap = "City Map",
  FileFolderBagInsert = "File Folder Bag Insert",

  BusinessRelationships = "Business Relationships",

  ConsistentPerformance = "Consistent Performance",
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
    durationMax?: number;
    moneyMax?: number;
    money?: number;
    duration?: number;
  };
  activitiesQueueable?: number;
};

export const CONFIG_PLAYER_UPGRADE_LIST: ConfigPlayerUpgrade[] = [
  {
    id: ConfigPlayerUpgradeId.Clipboard,
    cost: 10,
    flavortext: "A tool for taking notes. One more delivery queueable.",
    activitiesQueueable: 1,
  },
  {
    id: ConfigPlayerUpgradeId.FileFolder,
    cost: 100,
    flavortext: "A tool for organizing notes. One more delivery queueable.",
    activitiesQueueable: 1,
    unlockedBy: [ConfigPlayerUpgradeId.Clipboard],
  },
  {
    id: ConfigPlayerUpgradeId.FeedBag,
    cost: 500,
    flavortext:
      "Holds food. Eating on the bike keeps you on the bike letting you queue up more deliveries.",
    activitiesQueueable: 1,
    unlockedBy: [ConfigPlayerUpgradeId.FileFolder],
  },
  {
    id: ConfigPlayerUpgradeId.CityMap,
    cost: 1e3,
    flavortext:
      "A map of the city to help navigate more simultaneous deliveries.",
    activitiesQueueable: 1,
    unlockedBy: [ConfigPlayerUpgradeId.FeedBag],
  },
  {
    id: ConfigPlayerUpgradeId.FileFolderBagInsert,
    cost: 2.5e3,
    flavortext:
      "A sleeve to hold a file folder in a backpack. One more activity queueable.",
    unlockedBy: [
      ConfigPlayerUpgradeId.FileFolder,
      ConfigPlayerUpgradeId.MessengerBackpack,
    ],
    activitiesQueueable: 1,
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
      duration: 1.1,
      money: 1.25,
    },
  },
  {
    id: ConfigPlayerUpgradeId.LargerBackpack,
    cost: 500,
    flavortext: "A larger backpack helps to do larger deliveries.",
    unlockedBy: [ConfigPlayerUpgradeId.LargeBackpack],
    multiplier: {
      duration: 1.1,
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

  {
    id: ConfigPlayerUpgradeId.Racks,
    cost: 10e3,
    flavortext: "Strap stuff to it.",
    unlockedBy: [],
    multiplier: {
      money: 1.25,
      duration: 1.1,
    },
  },
  {
    id: ConfigPlayerUpgradeId.PorteurPack,
    cost: 25e3,
    flavortext:
      "Attaches to a rack. Protects whatever's inside from the elements. Has straps for compression.",
    multiplier: {
      money: 1.35,
      duration: 1.1,
    },
    unlockedBy: [ConfigPlayerUpgradeId.Racks],
  },

  {
    id: ConfigPlayerUpgradeId.BusinessRelationships,
    cost: 10e3,
    flavortext: "Businesses pay more for the work.",
    multiplier: {
      moneyMax: 1.25,
    },
  },

  {
    id: ConfigPlayerUpgradeId.ConsistentPerformance,
    cost: 15e3,
    flavortext: "Doing it for long enough you get constistent.",
    multiplier: {
      durationMax: 0.9,
    },
  },
];

export const CONFIG_PLAYER_UPGRADES = makeRecord<
  ConfigPlayerUpgradeId,
  ConfigPlayerUpgrade
>(CONFIG_PLAYER_UPGRADE_LIST);
