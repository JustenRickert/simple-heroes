import { interval, type Observable, tap, withLatestFrom } from "rxjs";
import type { GameState } from "../../types-old.ts";

export function makeLocalStorageEffect(state$: Observable<GameState>) {
  return interval(5e3).pipe(
    withLatestFrom(state$),
    tap(([, state]) => {
      localStorage.setItem("state", JSON.stringify(state));
    })
  );
}
