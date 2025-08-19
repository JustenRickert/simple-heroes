import { makeRecord } from "../util/make-record.ts";

export enum ConfigMessengerUpgradeId {
  FasterDeliveries = "Faster Deliveries",
  FreakyFastDeliveries = "Freaky Fast Deliveries",

  BiggerDeliveries = "Bigger Deliveries",
  CargoBicycleDeliveries = "Cargo Bicycle Upgrade",
}

export type ConfigMessengerUpgrade = {
  id: ConfigMessengerUpgradeId;
  flavortext: string;
  levelRequired: number;
  moneyCost: number;
  requires: ConfigMessengerUpgradeId[];
  multiplier: {
    duration?: number;
    money?: number;
  };
};

export const CONFIG_MESSENGER_UPGRADE_LIST: ConfigMessengerUpgrade[] = [
  {
    id: ConfigMessengerUpgradeId.FasterDeliveries,
    levelRequired: 2,
    moneyCost: 100,
    flavortext: "The messenger becomes faster.",
    requires: [],
    multiplier: {
      duration: 0.95,
    },
  },
  {
    id: ConfigMessengerUpgradeId.FreakyFastDeliveries,
    levelRequired: 4,
    moneyCost: 1e3,
    flavortext: "The messenger becomes freaky fast.",
    requires: [ConfigMessengerUpgradeId.FasterDeliveries],
    multiplier: {
      duration: 0.95,
    },
  },
  {
    id: ConfigMessengerUpgradeId.BiggerDeliveries,
    levelRequired: 2,
    moneyCost: 100,
    flavortext:
      "The messenger gets a big backpack. More money per delivery, but it takes them longer.",
    requires: [],
    multiplier: {
      money: 1.05,
      duration: 1.04,
    },
  },
  {
    id: ConfigMessengerUpgradeId.CargoBicycleDeliveries,
    levelRequired: 4,
    moneyCost: 1e3,
    flavortext:
      "The messenger gets a cargo bicycle. Slower, but more lucrative deliveries abound.",
    requires: [ConfigMessengerUpgradeId.BiggerDeliveries],
    multiplier: {
      money: 1.05,
      duration: 1.04,
    },
  },
];

export const CONFIG_MESSENGER_UPGRADES = makeRecord(
  CONFIG_MESSENGER_UPGRADE_LIST
);
