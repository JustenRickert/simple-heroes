import { ConfigAchievementId } from "./achievements/config.ts";
import {
  ConfigMessengerEventId,
  ConfigMessengerMutationId,
} from "./messenger/config.ts";
import { ConfigPlayerUpgradeId } from "./player/config.ts";

export type MessengerId = `messenger-${number}`;

export enum Route {
  Player = "Player",
  Messenger = "Messenger",
  Achievements = "Achievements",
}

export type PlayerActivity = {
  startTime: number;
  duration: number;
  money: number;
  queued: number;
};

export enum MessengerActivityType {
  Work = "WORK",
  Event = "EVENT",
}

export type MessengerActivityWork = {
  type: MessengerActivityType.Work;
  startTime: number;
  duration: number;
  money: number;
};

export type MessengerActivityEvent = {
  type: MessengerActivityType.Event;
  configId: ConfigMessengerEventId;
  winChance: number;
  startTime: number;
  duration: number;
  experience: number;
  queuedIds: ConfigMessengerEventId[];
};

export type MessengerActivity = MessengerActivityWork | MessengerActivityEvent;

export type Messenger = {
  id: MessengerId;
  activity: MessengerActivity;
  experience: number;
  level: number;
  mutations: Record<ConfigMessengerMutationId, boolean>;
};

export type Ui = {
  route: Route;
  selectedMessengerId: "" | MessengerId;
};

export type Achievement = {
  id: ConfigAchievementId;
  timestamp: number;
};

export type StatWins = {
  id: ConfigMessengerEventId;
  timestamp_firstTime: number;
  count: number;
};

export type GameState = {
  money: number;
  stats: {
    money_alltime: number;
    wins: Record<ConfigMessengerEventId, null | StatWins>;
  };
  achievements: Record<ConfigAchievementId, null | Achievement>;
  upgrades: Record<ConfigPlayerUpgradeId, boolean>;
  activity: null | PlayerActivity;
  messengers: Record<MessengerId, Messenger>;
  ui: Ui;
};

export type GameStateReducer = (state: GameState) => GameState;
