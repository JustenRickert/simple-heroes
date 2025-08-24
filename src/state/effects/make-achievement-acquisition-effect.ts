import { Observable, tap, throttleTime } from "rxjs";
import { CONFIG_ACHIEVEMENT_LIST } from "../../achievements/config.ts";
import { GameState } from "../../types.ts";
import { setGameState } from "../index.ts";
import { acquireAchievement } from "../../achievements/acquire-achievement.ts";

export function makeAchievementAcquisitionEffect(
  state$: Observable<GameState>
) {
  return state$.pipe(
    // TODO(?)
    // throttleTime(),
    tap((state) => {
      for (const config of CONFIG_ACHIEVEMENT_LIST) {
        if (state.achievements[config.id]) return;
        if (config.condition(state)) setGameState(acquireAchievement(config));
      }
    })
  );
}
