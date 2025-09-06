import { ConfigAchievementId } from "./achievements/config-achievement.ts";
import { ConfigQuestId } from "./hero/config-quests.ts";
import { ConfigPlayerUpgradeId } from "./player/config-upgrade.ts";

export type HeroId = `hero-${number}`;

export enum Route {
  Player = "Player",
  Hero = "Hero",
  Achievements = "Achievements",
}

export enum HeroStateType {
  Nothing = "NOTHING",
  Questing = "QUESTING",
  Dead = "DEAD",
}

export type HeroStateNothing = {
  type: HeroStateType.Nothing;
  startTime: number;
};

export type HeroStateQuesting = {
  type: HeroStateType.Questing;
  configId: ConfigQuestId;
  startTime: number;
  duration: number;

  // NOTE(really?): WIN and DEATH chance should be determined after the quest,
  // in case there are any upgrades done which might improve those chances
  // winChance: number;
  // deathChance: number;
};

export type HeroStateDead = {
  type: HeroStateType.Dead;
  configId: ConfigQuestId;
  startTime: number;
};

export type HeroState = HeroStateNothing | HeroStateQuesting | HeroStateDead;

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
  automationQuestId: "" | ConfigQuestId;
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
  selectedHeroId: "" | HeroId;
};

export type Achievement = {
  id: ConfigAchievementId;
  timestamp: number;
};

export type GameState = {
  gold: number;
  spirit: number;
  stats: {
    gold_alltime: number;
  };
  achievements: Record<ConfigAchievementId, null | Achievement>;
  upgrades: Record<ConfigPlayerUpgradeId, boolean>;
  heroes: Record<HeroId, Hero>;
  ui: Ui;
};

export type GameStateReducer = (state: GameState) => GameState;
