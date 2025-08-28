import { Observable, tap } from "rxjs";
import { acquireAchievement } from "../../achievements/acquire-achievement.ts";
import { CONFIG_ACHIEVEMENT_LIST } from "../../achievements/config-achievement.ts";
import { GameState } from "../../types.ts";
import {
  GameNotificationType,
  sendGameNotificationPlayer,
} from "../game-notification.ts";
import { setGameState } from "../index.ts";

export function makeAchievementAcquisitionEffect(
  state$: Observable<GameState>
) {
  return state$.pipe(
    // TODO(?)
    // throttleTime(),
    tap((state) => {
      for (const config of CONFIG_ACHIEVEMENT_LIST) {
        if (state.achievements[config.id]) continue;
        if (config.condition(state)) {
          sendGameNotificationPlayer({
            type: GameNotificationType.PlayerAchievement,
            timestamp: Date.now(),
            achievementId: config.id,
          });
          setGameState(acquireAchievement(config));
        }
      }
    })
  );
}
