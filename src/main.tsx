import "./index.css";

import { Provider as JotaiProvider } from "jotai";
import { createRoot } from "react-dom/client";
import { merge, Subject } from "rxjs";

import { App } from "./app.tsx";
import { makeMessengerActivityEffect } from "./state/effects/make-messenger-activity-effect.ts";
import { $GameState, STORE } from "./state/index.ts";
import { GameState } from "./types.ts";

const root = createRoot(document.getElementById("app") as HTMLElement);

root.render(
  <JotaiProvider store={STORE}>
    <App />
  </JotaiProvider>
);

export const state$ = new Subject<GameState>();

const sub = merge(makeMessengerActivityEffect(state$)).subscribe();
// makeLocalStorageEffect(state$),
// makeMessengerActivityEffect(state$),
// makeCheckpointEffect(state$),
// makeCheckpointManifestsEffect(state$)

state$.next(STORE.get($GameState));
STORE.sub($GameState, () => {
  state$.next(STORE.get($GameState));
});

if (import.meta.hot) {
  // import.meta.hot.dispose(() => {
  //   root.unmount();
  // });
  import.meta.hot.accept(() => {
    sub.unsubscribe();
  });
}
