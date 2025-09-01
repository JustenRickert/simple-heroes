import { ConfigAchievementId } from "./achievements/config-achievement.ts";
import { ConfigQuestId } from "./messenger/config-events.ts";
import { ConfigPlayerUpgradeId } from "./player/config-upgrade.ts";

export type HeroId = `hero-${number}`;

export enum Route {
  Player = "Player",
  Hero = "Hero",
  Achievements = "Achievements",
}

export enum HeroStateType {
  Nothing = "NOTHING",
  Event = "EVENT",
  Dead = "DEAD",
}

export type HeroStateNothing = {
  type: HeroStateType.Nothing;
  startTime: number;
};

export type HeroStateEvent = {
  type: HeroStateType.Event;
  configId: ConfigQuestId;
  startTime: number;

  // TODO(maybe?): Should these need mutations applied here? Or later in the
  // effect?  Doing it later in the effect would mean
  // upgrades/mutations/whatever could have an effect on in-progress events
  winChance: number;
  deathChance: number;
  duration: number;
  experience: number;
};

export type HeroStateDead = {
  type: HeroStateType.Dead;
  configId: ConfigQuestId;
};

export type HeroState = HeroStateNothing | HeroStateEvent | HeroStateDead;

export enum MessengerNotificationType {
  EventResult = "EVENT_RESULT",
  FunText = "FUN_TEXT",
}

export type MessengerNotificationEventResult = {
  id: number;
  type: MessengerNotificationType.EventResult;
  configId: ConfigQuestId;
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

export type Hero = {
  id: HeroId;
  state: HeroState;
  experience: number;
  level: number;
  // mutations: Record<ConfigMessengerMutationId, boolean>;
  quests: Record<
    ConfigQuestId,
    {
      id: ConfigQuestId;
      count: number;
    }
  >;
  notifications: MessengerNotification[];
};

export type Ui = {
  route: Route;
  selectedMessengerId: "" | HeroId;
};

export type Achievement = {
  id: ConfigAchievementId;
  timestamp: number;
};

export type GameState = {
  gold: number;
  stats: {
    gold_alltime: number;
  };
  achievements: Record<ConfigAchievementId, null | Achievement>;
  upgrades: Record<ConfigPlayerUpgradeId, boolean>;
  heroes: Record<HeroId, Hero>;
  ui: Ui;
};

export type GameStateReducer = (state: GameState) => GameState;
