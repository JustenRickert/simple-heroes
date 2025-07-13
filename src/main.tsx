import { Provider } from "jotai";
import { render } from "preact";
import { merge, Subject } from "rxjs";

import { App } from "./app.tsx";
import {
  makeMessengerTaskEffect,
  makeLocalStorageEffect,
  makeCheckpointManifestEffect,
} from "./state/effects.ts";
import { $State, STORE } from "./state/index.ts";
import type { GameState } from "./types.ts";

import "./index.css";

render(
  <Provider store={STORE}>
    <App />
  </Provider>,
  document.getElementById("app") as HTMLElement
);

export const state$ = new Subject<GameState>();

const sub = merge(
  makeLocalStorageEffect(state$),
  makeMessengerTaskEffect(state$),
  makeCheckpointManifestEffect(state$)
).subscribe();

state$.next(STORE.get($State));
STORE.sub($State, () => {
  state$.next(STORE.get($State));
});

// @ts-expect-error
if (import.meta.hot) {
  // @ts-expect-error
  import.meta.hot.accept(() => {
    sub.unsubscribe();
  });
}
