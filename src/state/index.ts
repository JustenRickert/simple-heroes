import { atom, createStore } from "jotai";
import { useMemo } from "preact/hooks";

import type { GameState, MessengerId } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { makeDefaultState } from "./default-state.ts";

export const STORE = createStore();

export const $State = atom<GameState>(makeDefaultState());

export function setGameState(reducer: (state: GameState) => GameState) {
  const state = reducer(STORE.get($State));
  STORE.set($State, state);
}

export function getGameState() {
  return STORE.get($State);
}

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
        invariant(messenger);
        return messenger;
      }),
    [id]
  );
}

// @ts-expect-error
if (import.meta.hot) {
  // @ts-expect-error
  import.meta.hot.accept(() => {
    window.location.reload();
  });
}
