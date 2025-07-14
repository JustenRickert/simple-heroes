import { Provider } from "jotai";
import { createRoot } from "react-dom/client";
import { merge, Subject } from "rxjs";

import { App } from "./app.tsx";
import { makeCheckpointManifestEffect } from "./state/effects/checkpoint-manifests.ts";
import { makeLocalStorageEffect } from "./state/effects/local-storage.ts";
import { makeMessengerActivityEffect } from "./state/effects/messenger-activity.ts";
import { $State, STORE } from "./state/index.ts";
import type { GameState } from "./types.ts";

import "./index.css";

const root = createRoot(document.getElementById("app") as HTMLElement);

root.render(
  <Provider store={STORE}>
    <App />
  </Provider>
);

export const state$ = new Subject<GameState>();

const sub = merge(
  makeLocalStorageEffect(state$),
  makeMessengerActivityEffect(state$),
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
