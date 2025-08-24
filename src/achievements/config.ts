import { GameState } from "../types.ts";
import { makeRecord } from "../util/make-record.ts";

export enum ConfigAchievementId {
  FirstMessenger = "First Messenger",
}

export type ConfigAchievement = {
  id: ConfigAchievementId;
  condition(state: GameState): boolean;
};

export const CONFIG_ACHIEVEMENT_LIST: ConfigAchievement[] = [
  {
    id: ConfigAchievementId.FirstMessenger,
    condition(state) {
      return Object.keys(state.messengers).length > 0;
    },
  },
];

export const CONFIG_ACHIEVEMENTS = makeRecord(CONFIG_ACHIEVEMENT_LIST);
