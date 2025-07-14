import { atom, createStore } from "jotai";
import { useMemo } from "react";

import type { Checkpoint, GameState, MessengerId } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { mergeRight } from "../util/merge-right.ts";
import { getStoredState, makeDefaultState } from "./default-state.ts";
import { makeMessenger } from "./messenger.ts";
import { withDefaults } from "../util/with-defaults.ts";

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

export const $MessengerIds = atom((get) => {
  const messengers = get($Messengers);
  return messengers.map((m) => m.id);
});

export function $Messenger(id: MessengerId) {
  return useMemo(
    () =>
      atom((get) => {
        const messenger = get($Messengers).find((m) => m.id === id);
        invariant(messenger, {
          id,
          messengers: get($Messengers),
        });
        return messenger;
      }),
    [id]
  );
}

export const $Manifests = atom((get) => get($State).manifests);

export const $AllManifestsList = atom((get) =>
  Object.values(get($Manifests)).flat()
);

export function $Checkpoint(checkpoint: Checkpoint) {
  return useMemo(
    () =>
      atom((get) => {
        const manifest = get($Manifests)[checkpoint];
        invariant(manifest);
        return manifest;
      }),
    [checkpoint]
  );
}

// @ts-expect-error
if (import.meta.hot) {
  // @ts-expect-error
  import.meta.hot.accept(() => {
    window.location.reload();
  });
}
