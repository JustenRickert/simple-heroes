import { EMPTY, map, Observable, switchMap, tap, timer } from "rxjs";

import { completeActivity } from "../../player/reducers.ts";
import { GameState } from "../../types.ts";
import { setGameState } from "../index.ts";
import {
  GameNotificationType,
  sendGameNotificationPlayer,
} from "../game-notification.ts";

export function makeActivityEffect(state$: Observable<GameState>) {
  return state$.pipe(
    map((state) => state.activity),
    switchMap((activity) => {
      if (!activity) return EMPTY;
      const since = Date.now() - activity.startTime;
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
