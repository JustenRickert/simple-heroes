import { useMemo } from "react";
import { atom, createStore, useAtom, useAtomValue } from "jotai";
import { atomFamily } from "jotai/utils";

import type { CheckpointId, GameState, MessengerId } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { mergeRight } from "../util/merge-right.ts";
import { withDefaults } from "../util/with-defaults.ts";
import { getStoredState, makeDefaultState } from "./default-state.ts";
import { makeMessenger } from "./messenger.ts";

export const STORE = createStore();

function makeInitialState() {
  const storedState = getStoredState();
  if (storedState) {
    const defState = makeDefaultState();
    for (const i in storedState.messengers) {
      storedState.messengers[i] = withDefaults(
        storedState.messengers[i],
        makeMessenger()
      );
    }
    return mergeRight(storedState, defState);
  }
  return makeDefaultState();
}

export const $State = atom<GameState>(makeInitialState());

console.log($State.init);

export function setGameState(reducer: (state: GameState) => GameState) {
  const state = reducer(STORE.get($State));
  STORE.set($State, state);
}

export function getGameState() {
  return STORE.get($State);
}

export const $Ui = atom((get) => get($State).ui);

export const $Stats = atom((get) => get($State).stats);

export const $Points = atom((get) => get($State).points);

export const $Messengers = atom((get) => get($State).messengers);

export const $MessengersFree = atom((get) =>
  get($Messengers).filter((m) => !m.activity)
);

export const $MessengerIds = atom((get) => {
  const messengers = get($Messengers);
  return messengers.map((m) => m.id);
});

export function $Messenger(id: MessengerId) {
  return useMemo(
    () =>
      atom((get) => {
        const m = get($Messengers).find((m) => m.id === id);
        invariant(m);
        return m;
      }),
    [id]
  );
}

export const $Checkpoints = atom((get) => get($State).checkpoints);

export const $CheckpointList = atom((get) => Object.values(get($Checkpoints)));

export const $AllManifestsList = atom((get) =>
  Object.values(get($Checkpoints)).flatMap((c) => c.manifests)
);

export const $Checkpoint = atomFamily((id: CheckpointId) =>
  atom((get) => get($Checkpoints)[id])
);

if (import.meta.hot) {
  import.meta.hot.accept(() => {
    window.location.reload();
  });
}
