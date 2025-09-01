import { makeRecord } from "../util/make-record.ts";

export const MESSENGER_EVENT_WIN_CHANCE_RATE = 0.05; // higher is harder?
export const MESSENGER_EVENT_DEATH_CHANCE_RATE = 0.03; // higher is harder?
export const MESSENGER_DURATION_LEVEL_DIFF_MULTIPLIER = 0.9;
export const MESSENGER_EXPERIENCE_LEVEL_DIFF_MULTIPLIER = 0.9;

export enum ConfigMessengerEventTaskId {
  Travel = "Travel",
}

export enum ConfigMessengerEventId {
  NewspaperDelivery = "Newspaper Delivery",

  // NeighborhoodAlleycat = "Neighborhood Alleycat",
  // UptownAlleycat = "Uptown Alleycat",
  // DowntownAlleycat = "Downtown Alleycat",
  // SuburbanGravelGrinder = "Suburban Gravel Grinder",

  // DowntownDeathspin = "Downtown Deathspin",
}

export enum ConfigMessengerEventType {
  Work = "WORK",
  Task = "TASK",
}

export type ConfigMessengerEventTask = {
  id: ConfigMessengerEventId;
  type: ConfigMessengerEventType.Task;
  flavortext: string;
  level: number;
  cost: number;
  experience: number;
  deathChance: number;
  unlockedByCompleting: ConfigMessengerEventTaskId;
};

export type ConfigMessengerEventWork = {
  id: ConfigMessengerEventId;
  type: ConfigMessengerEventWork;
  level: number;
  flavortext: string;
  money: number;
  duration: number;
};

export type ConfigMessengerEvent =
  | ConfigMessengerEventWork
  | ConfigMessengerEventTask;

export type ConfigMessengerEventInput = Omit<
  ConfigMessengerEventTask,
  "experience" | "duration" | "cost"
> & {
  /**
   * @override
   */
  deathChance?: number;
};

function cost(config: ConfigMessengerEventInput) {
  const BASE = 10;
  const RATE = 5;
  return Math.floor(BASE + RATE * config.level);
}

function experienceRange(config: ConfigMessengerEventInput): [number, number] {
  const BASE = 2;
  const RATE = 3;
  const min = BASE + RATE * config.level;
  return [Math.ceil(min), Math.ceil(1.2 * min)];
}

function durationRange(config: ConfigMessengerEventInput): [number, number] {
  const BASE = 5e3;
  const RATE = 5e3;
  const min = BASE + RATE * config.level;
  return [min, 1.2 * min];
}

const CONFIG_MESSENGER_EVENT_INPUT_LIST: ConfigMessengerEventInput[] = [
  // {
  //   id: ConfigMessengerEventId.NewspaperDelivery,
  //   level: 1,
  //   deathChance: 0,
  // },
  // {
  //   id: ConfigMessengerEventId.NeighborhoodAlleycat,
  //   level: 1,
  //   deathChance: 0,
  // },
  // {
  //   id: ConfigMessengerEventId.NeighborhoodAlleycat,
  //   level: 1,
  // },
  // {
  //   id: ConfigMessengerEventId.UptownAlleycat,
  //   level: 2,
  //   unlockedByWinning: [ConfigMessengerEventId.NeighborhoodAlleycat],
  // },
  // {
  //   id: ConfigMessengerEventId.DowntownAlleycat,
  //   level: 3,
  //   unlockedByWinning: [ConfigMessengerEventId.UptownAlleycat],
  // },
  // {
  //   id: ConfigMessengerEventId.SuburbanGravelGrinder,
  //   level: 4,
  //   unlockedByWinning: [ConfigMessengerEventId.DowntownAlleycat],
  // },
  // {
  //   id: ConfigMessengerEventId.DowntownDeathspin,
  //   level: 8,
  //   unlockedByWinning: [ConfigMessengerEventId.DowntownAlleycat],
  // },
];

export const CONFIG_MESSENGER_EVENT_LIST: ConfigMessengerEvent[] =
  CONFIG_MESSENGER_EVENT_INPUT_LIST.map((configInput) => ({
    ...configInput,
    cost: cost(configInput),
    experience: experienceRange(configInput),
    duration: durationRange(configInput),
  }));

export const CONFIG_MESSENGER_EVENTS = makeRecord<
  ConfigMessengerEventId,
  ConfigMessengerEvent
>(CONFIG_MESSENGER_EVENT_LIST);
