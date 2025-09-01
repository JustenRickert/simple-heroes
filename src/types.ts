import { ConfigAchievementId } from "./achievements/config-achievement.ts";
import { ConfigMessengerEventId } from "./messenger/config-events.ts";
import { ConfigMessengerMutationId } from "./messenger/config-mutations.ts";
import { ConfigPlayerUpgradeId } from "./player/config-upgrade.ts";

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

export enum MessengerStateType {
  Nothing = "NOTHING",
  Work = "WORK",
  Event = "EVENT",
  Dead = "DEAD",
}

export type MessengerStateNothing = {
  type: MessengerStateType.Nothing;
  startTime: number;
};

export type MessengerStateWork = {
  type: MessengerStateType.Work;
  startTime: number;

  // TODO(maybe?) These should represent rolled values, and should not be
  // affected by upgrades/mutations/whatever
  duration: number;
  money: number;
};

export type MessengerStateEvent = {
  type: MessengerStateType.Event;
  configId: ConfigMessengerEventId;
  startTime: number;

  // TODO(maybe?): Should these need mutations applied here? Or later in the
  // effect?  Doing it later in the effect would mean
  // upgrades/mutations/whatever could have an effect on in-progress events
  winChance: number;
  deathChance: number;
  duration: number;
  experience: number;
};

export type MessengerStateDead = {
  type: MessengerStateType.Dead;
  configId: ConfigMessengerEventId;
};

export type MessengerState =
  | MessengerStateNothing
  | MessengerStateWork
  | MessengerStateEvent
  | MessengerStateDead;

export type StatWins = {
  id: ConfigMessengerEventId;
  timestamp_firstTime: number;
  count: number;
};

export enum MessengerNotificationType {
  EventResult = "EVENT_RESULT",
  FunText = "FUN_TEXT",
}

export type MessengerNotificationEventResult = {
  id: number;
  type: MessengerNotificationType.EventResult;
  configId: ConfigMessengerEventId;
  experience: number;
  won: boolean;
};

export type MessengerNotificationFunText = {
  id: number;
  type: MessengerNotificationType.FunText;
  text: string;
};

export type MessengerNotification =
  | MessengerNotificationEventResult
  | MessengerNotificationFunText;

export type Messenger = {
  id: MessengerId;
  state: MessengerState;
  experience: number;
  level: number;
  mutations: Record<ConfigMessengerMutationId, boolean>;
  events: Record<
    ConfigMessengerEventId,
    {
      id: ConfigMessengerEventId;
      count: number;
      wins: number;
    }
  >;
  notifications: MessengerNotification[];
};

export type Ui = {
  route: Route;
  selectedMessengerId: "" | MessengerId;
};

export type Achievement = {
  id: ConfigAchievementId;
  timestamp: number;
};

export type GameState = {
  money: number;
  stats: {
    money_alltime: number;
  };
  achievements: Record<ConfigAchievementId, null | Achievement>;
  upgrades: Record<ConfigPlayerUpgradeId, boolean>;
  activity: null | PlayerActivity;
  messengers: Record<MessengerId, Messenger>;
  ui: Ui;
};

export type GameStateReducer = (state: GameState) => GameState;
