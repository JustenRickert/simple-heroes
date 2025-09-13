import "./index.css";

import { Provider as JotaiProvider } from "jotai";
import { createRoot } from "react-dom/client";
import { merge } from "rxjs";
import { App } from "./app.tsx";
import { makeLocalStorageEffect } from "./state/effects/local-storage.ts";
import { makeHeroEffect } from "./state/effects/make-hero-effect.ts";
import { makeTavernEffect } from "./state/effects/make-tavern-effect.ts";
import {
  $GameState,
  getGameStateSubject,
  setGameState,
  STORE,
} from "./state/index.ts";

const root = createRoot(document.getElementById("app") as HTMLElement);

root.render(
  <JotaiProvider store={STORE}>
    <App />
  </JotaiProvider>
);

const state$ = getGameStateSubject();

const sub = merge(
  makeLocalStorageEffect(state$),
  // makeActivityEffect(state$),
  makeHeroEffect(state$),
  makeTavernEffect(state$)
  // makeAchievementAcquisitionEffect(state$)
).subscribe(setGameState);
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
