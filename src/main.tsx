import "./index.css";

import { Provider as JotaiProvider } from "jotai";
import { createRoot } from "react-dom/client";
import { merge } from "rxjs";

import { App } from "./app.tsx";
import { makeActivityEffect } from "./state/effects/make-activity-effect.ts";
import { $GameState, getGameStateSubject, STORE } from "./state/index.ts";
import { makeMessengerActivityEffect } from "./state/effects/make-messenger-activity-effect.ts";
import { makeLocalStorageEffect } from "./state/effects/local-storage.ts";
import { makeAchievementAcquisitionEffect } from "./state/effects/make-achievement-acquisition-effect.ts";

const root = createRoot(document.getElementById("app") as HTMLElement);

root.render(
  <JotaiProvider store={STORE}>
    <App />
  </JotaiProvider>
);

const state$ = getGameStateSubject();

const sub = merge(
  makeLocalStorageEffect(state$),
  makeActivityEffect(state$),
  makeMessengerActivityEffect(state$),
  makeAchievementAcquisitionEffect(state$)
).subscribe();

state$.next(STORE.get($GameState));
const disposeStore = STORE.sub($GameState, () => {
  state$.next(STORE.get($GameState));
});

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    disposeStore();
    sub.unsubscribe();
    root.unmount();
  });
}
