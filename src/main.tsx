import { Provider } from "jotai";
import { render } from "preact";
import { Subject } from "rxjs";

import { App } from "./app.tsx";
import { makeMessengerTaskEffect } from "./state/effects.ts";
import { $State, STORE } from "./state/index.ts";
import type { GameState } from "./types.ts";

import "./index.css";

render(
  <Provider store={STORE}>
    <App />
  </Provider>,
  document.getElementById("app") as HTMLElement
);

export const STATE_SUBJECT = new Subject<GameState>();

STORE.sub($State, () => {
  STATE_SUBJECT.next(STORE.get($State));
});

const sub = makeMessengerTaskEffect(STATE_SUBJECT.asObservable()).subscribe();

// @ts-expect-error
if (import.meta.hot) {
  // @ts-expect-error
  import.meta.hot.accept(() => {
    sub.unsubscribe();
  });
}
