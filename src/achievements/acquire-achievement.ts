import { GameStateReducer } from "../types.ts";
import { ConfigAchievement } from "./config-achievement.ts";

export function acquireAchievement(
  config: ConfigAchievement
): GameStateReducer {
  return (state) => {
    return {
      ...state,
      achievements: {
        ...state.achievements,
        [config.id]: {
          id: config.id,
          timestamp: Date.now(),
        },
      },
    };
  };
}
