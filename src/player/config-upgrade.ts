import { makeRecord } from "../util/make-record.ts";

export enum ConfigPlayerUpgradeId {
  ThePurposeOfTheAutomaton = "The Purpose of the Automaton",
  TaxCollection = "Tax Collection",
  Tavern = "Tavern",
}

export type ConfigPlayerUpgrade = {
  id: ConfigPlayerUpgradeId;
  cost: {
    gold?: number;
    spirit?: number;
  };
  description: string;
  flavortext: string;
  /**
   * The idea here is that different things will be able to be automated (like
   * sending a hero on a quest).
   */
  automations?: number;
  adder?: {
    gold?: number;
  };
  multiplier?: {
    gold?: number;
  };
};

export const CONFIG_PLAYER_UPGRADE_LIST: ConfigPlayerUpgrade[] = [
  {
    id: ConfigPlayerUpgradeId.ThePurposeOfTheAutomaton,
    cost: {
      spirit: 1,
    },
    description: "Allows one more automation.",
    flavortext:
      "A human being can be made to move in imitation of the mechanical being.",
    automations: 1,
  },

  {
    id: ConfigPlayerUpgradeId.TaxCollection,
    cost: {
      gold: 50,
    },
    description: "Increases gold gained by collecting taxes.",
    flavortext:
      "It helps to have a regular route of peasant households to extort. Thankfully this is a video game and there isn't a nearby barbarian camp for a peasant to seek refuge at.",
    adder: {
      gold: 1,
    },
  },

  {
    id: ConfigPlayerUpgradeId.Tavern,
    cost: {
      gold: 250,
    },
    description: "Automatically generates quests.",
    flavortext: "A place fore heroes to get mutten and ale.",
  },

  // {
  //   id: ConfigPlayerUpgradeId.Clipboard,
  //   cost: 10,
  //   flavortext: "A tool for taking notes. One more delivery queueable.",
  //   activitiesQueueable: 1,
  // },
  // {
  //   id: ConfigPlayerUpgradeId.FileFolder,
  //   cost: 500,
  //   flavortext: "A tool for organizing notes. Two more deliveries queueable.",
  //   activitiesQueueable: 2,
  //   unlockedBy: [ConfigPlayerUpgradeId.Clipboard],
  // },
  // {
  //   id: ConfigPlayerUpgradeId.FeedBag,
  //   cost: 1.5e3,
  //   flavortext:
  //     "Holds food. Eating on the bike keeps you on the bike letting you queue up (3) more deliveries.",
  //   activitiesQueueable: 3,
  //   unlockedBy: [ConfigPlayerUpgradeId.FileFolder],
  // },
  // {
  //   id: ConfigPlayerUpgradeId.CityMap,
  //   cost: 5e3,
  //   flavortext:
  //     "A map of the city to help navigate more simultaneous deliveries.",
  //   activitiesQueueable: 4,
  //   unlockedBy: [ConfigPlayerUpgradeId.FeedBag],
  // },
  // {
  //   id: ConfigPlayerUpgradeId.FileFolderBagInsert,
  //   cost: 10e3,
  //   flavortext:
  //     "A sleeve to hold a file folder in a backpack. Five more activities queueable.",
  //   unlockedBy: [
  //     ConfigPlayerUpgradeId.FileFolder,
  //     ConfigPlayerUpgradeId.MessengerBackpack,
  //   ],
  //   activitiesQueueable: 5,
  // },
  // {
  //   id: ConfigPlayerUpgradeId.JustFaster,
  //   cost: 250,
  //   flavortext: "You just become faster.",
  //   multiplier: {
  //     duration: 0.7,
  //   },
  // },
  // {
  //   id: ConfigPlayerUpgradeId.AerobicBase,
  //   cost: 1.5e3,
  //   flavortext:
  //     "A cultivated aerobic base means you don't slow down after a long day.",
  //   unlockedBy: [ConfigPlayerUpgradeId.JustFaster],
  //   multiplier: {
  //     duration: 0.7,
  //   },
  // },
  // {
  //   id: ConfigPlayerUpgradeId.IntervalTraining,
  //   cost: 15e3,
  //   flavortext: "A good exercise routine does wonders.",
  //   unlockedBy: [ConfigPlayerUpgradeId.AerobicBase],
  //   multiplier: {
  //     duration: 0.7,
  //   },
  // },
  // {
  //   id: ConfigPlayerUpgradeId.LargeBackpack,
  //   cost: 25,
  //   flavortext: "A large backpack helps to do large deliveries.",
  //   multiplier: {
  //     duration: 1.25,
  //     money: 1.5,
  //   },
  // },
  // {
  //   id: ConfigPlayerUpgradeId.LargerBackpack,
  //   cost: 500,
  //   flavortext: "A larger backpack helps to do larger deliveries.",
  //   unlockedBy: [ConfigPlayerUpgradeId.LargeBackpack],
  //   multiplier: {
  //     duration: 1.25,
  //     money: 1.5,
  //   },
  // },
  // {
  //   id: ConfigPlayerUpgradeId.MessengerBackpack,
  //   cost: 5e3,
  //   flavortext: "A professional messenger backpack for any hauling need.",
  //   unlockedBy: [ConfigPlayerUpgradeId.LargerBackpack],
  //   multiplier: {
  //     duration: 1.25,
  //     money: 1.5,
  //   },
  // },
  // {
  //   id: ConfigPlayerUpgradeId.Racks,
  //   cost: 10e3,
  //   flavortext: "Strap stuff to it.",
  //   unlockedBy: [],
  //   multiplier: {
  //     duration: 1.25,
  //     money: 1.5,
  //   },
  // },
  // {
  //   id: ConfigPlayerUpgradeId.PorteurPack,
  //   cost: 25e3,
  //   flavortext:
  //     "Attaches to a rack. Protects whatever's inside from the elements. Has straps for compression.",
  //   multiplier: {
  //     duration: 1.25,
  //     money: 1.5,
  //   },
  //   unlockedBy: [ConfigPlayerUpgradeId.Racks],
  // },
  // {
  //   id: ConfigPlayerUpgradeId.BusinessRelationships,
  //   cost: 10e3,
  //   flavortext: "Businesses pay more for the work.",
  //   multiplier: {
  //     moneyMax: 2,
  //   },
  // },
  // {
  //   id: ConfigPlayerUpgradeId.ConsistentPerformance,
  //   cost: 15e3,
  //   flavortext: "Doing it for long enough you get constistent.",
  //   multiplier: {
  //     durationMax: 0.9,
  //   },
  // },
];

export const CONFIG_PLAYER_UPGRADES = makeRecord<
  ConfigPlayerUpgradeId,
  ConfigPlayerUpgrade
>(CONFIG_PLAYER_UPGRADE_LIST);
