import { ConfigAchievementId } from "./achievements/config-achievement.ts";
import { ConfigBattleId } from "./hero/config-battles.ts";
import { ConfigPlayerUpgradeId } from "./player/config-upgrade.ts";

export type HeroId = `hero-${number}`;
export type QuestId = `quest-${number}`;

export enum Route {
  Player = "Player",
  Hero = "Hero",
  Achievements = "Achievements",
  Town = "Town",
}

export enum HeroTransientType {
  Nothing = "NOTHING",
  Battling = "BATTLING",
  Healing = "HEALING",
  Questing = "QUESTING",
  Dead = "DEAD",
}

export type HeroTransientNothing = {
  type: HeroTransientType.Nothing;
  startTime: number;
};

export type HeroTransientHealing = {
  type: HeroTransientType.Healing;
  startTime: number;
};

export type HeroTransientBattling = {
  type: HeroTransientType.Battling;
  configId: ConfigBattleId;
  startTime: number;
};

export enum QuestType {
  Town = "Town",
  Forest = "Forest",
  Cave = "Cave",
}

export type Quest = {
  id: QuestId;
  type: QuestType;
  inProgressHeroId: "" | HeroId;
  battles: {
    completed: boolean;
    configId: ConfigBattleId;
  }[];
  reward: {
    gold: number;
    experience: number;
  };
};

/**
 * @description "Questing" is just "Battling" in sequence
 */
export type HeroTransientQuesting = {
  type: HeroTransientType.Questing;
  startTime: number;
  battleStartTime: number;
  questId: QuestId;
};

export type HeroTransientDead = {
  type: HeroTransientType.Dead;
  configId: ConfigBattleId;
  startTime: number;
};

export type HeroTransient =
  | HeroTransientNothing
  | HeroTransientHealing
  | HeroTransientBattling
  | HeroTransientDead
  | HeroTransientQuesting;

export enum MessengerNotificationType {
  EventResult = "EVENT_RESULT",
  FunText = "FUN_TEXT",
}

export type MessengerNotificationEventResult = {
  id: number;
  type: MessengerNotificationType.EventResult;
  configId: ConfigBattleId;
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

export enum HeroAutomationType {
  None = "NONE",
  Battle = "BATTLE",
  Quest = "QUEST",
}

export type HeroAutomationNone = {
  type: HeroAutomationType.None;
};

export type HeroAutomationBattle = {
  type: HeroAutomationType.Battle;
  battleId: ConfigBattleId;
};

export type HeroAutomationQuest = {
  type: HeroAutomationType.Quest;
  questId: QuestId;
};

export type Hero = {
  id: HeroId;
  transient: HeroTransient;
  experience: number;
  level: number;
  // mutations: Record<ConfigMessengerMutationId, boolean>;
  automation: HeroAutomationNone | HeroAutomationBattle | HeroAutomationQuest;
  battles: Record<
    ConfigBattleId,
    {
      id: ConfigBattleId;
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
  quests: Record<QuestId, Quest>;
};

export type GameStateReducer = (state: GameState) => GameState;
