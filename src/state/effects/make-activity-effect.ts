import { EMPTY, map, Observable, switchMap, tap, timer } from "rxjs";

import { GameState } from "../../types.ts";
import { setGameState } from "../index.ts";
import { completeActivity } from "../reducers/player-messenger.ts";

export function makeActivityEffect(state$: Observable<GameState>) {
  return state$.pipe(
    map((state) => state.activity),
    switchMap((activity) => {
      if (!activity) return EMPTY;
      const since = Date.now() - activity.startTime;
      return timer(activity.duration - since).pipe(
        tap(() => {
          setGameState(completeActivity());
        })
      );
    })
  );
}
