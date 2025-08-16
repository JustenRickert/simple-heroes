import { delay, Observable, tap, throttleTime } from "rxjs";
import type { GameState } from "../../types-old.ts";

export function makeLocalStorageEffect(state$: Observable<GameState>) {
  const TIMEOUT = 15e3;
  return state$.pipe(
    delay(TIMEOUT),
    throttleTime(TIMEOUT),
    tap((state) => {
      localStorage.setItem("state", JSON.stringify(state));
    })
  );
}
