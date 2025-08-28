import { EMPTY, map, Observable, switchMap, tap, timer } from "rxjs";

import { completeActivity } from "../../player/reducers.ts";
import { GameState } from "../../types.ts";
import { setGameState } from "../index.ts";

export function makeActivityEffect(state$: Observable<GameState>) {
  return state$.pipe(
    map((state) => state.activity),
    switchMap((activity) => {
      if (!activity) return EMPTY;
      const since = Date.now() - activity.startTime;
      // TODO need to do the same remaining interval calculation that's being
      // done for messenger activity effects
      return timer(activity.duration - since).pipe(
        tap(() => {
          // sendGameNotificationPlayer({
          //   type: GameNotificationType.PlayerTest,
          //   text: "this is a test",
          // });
          setGameState(completeActivity());
        })
      );
    })
  );
}
