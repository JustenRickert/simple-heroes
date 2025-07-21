import { Provider as JotaiProvider } from "jotai";
import { createRoot } from "react-dom/client";
import { merge, Subject } from "rxjs";
import { MantineProvider } from "@mantine/core";

import { App } from "./app.tsx";
import { makeCheckpointManifestsEffect } from "./state/effects/checkpoint-manifests.ts";
import { makeCheckpointEffect } from "./state/effects/checkpoint.ts";
import { makeLocalStorageEffect } from "./state/effects/local-storage.ts";
import { makeMessengerActivityEffect } from "./state/effects/messenger-activity.ts";
import { $State, STORE } from "./state/index.ts";
import type { GameState } from "./types.ts";

import "@mantine/core/styles.css";
import "./index.css";

const root = createRoot(document.getElementById("app") as HTMLElement);

root.render(
  <MantineProvider>
    <JotaiProvider store={STORE}>
      <App />
    </JotaiProvider>
  </MantineProvider>
);

export const state$ = new Subject<GameState>();

const sub = merge(
  makeLocalStorageEffect(state$),
  makeMessengerActivityEffect(state$),
  makeCheckpointEffect(state$),
  makeCheckpointManifestsEffect(state$)
).subscribe();

state$.next(STORE.get($State));
STORE.sub($State, () => {
  state$.next(STORE.get($State));
});

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    root.unmount();
  });
  import.meta.hot.accept(() => {
    sub.unsubscribe();
  });
}
