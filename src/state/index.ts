import { atom, createStore } from "jotai";
import { atomFamily } from "jotai/utils";
import { makeDefaultState } from "./default-state.ts";
import { withDefaults } from "../util/with-defaults.ts";
import { GameState, MessengerId } from "../types.ts";

export const LOCAL_STORAGE_KEY = "state";

export const STORE = createStore();

function getStoredState(): GameState | null {
  return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? "null");
}

function makeInitialState() {
  const storedState = getStoredState();
  if (storedState) {
    const defaultState = makeDefaultState();
    return withDefaults(storedState, defaultState);
  }
  return makeDefaultState();
}

export const $GameState = atom<GameState>(makeInitialState());

console.log($GameState.init);

export function getGameState() {
  return STORE.get($GameState);
}

export function setGameState(reducer: (state: GameState) => GameState) {
  const state = reducer(getGameState());
  STORE.set($GameState, state);
}

export const $Ui = atom((get) => get($GameState).ui);

export const $Places = atom((get) => get($GameState).places);

export const $Messengers = atom((get) => get($GameState).messengers);

// TODO will this work?
export const $MessengerIdList = atom((get) => {
  return Object.values(get($GameState).messengers).map(
    (messenger) => messenger.id
  );
});

export const $Messenger = atomFamily((id: MessengerId) =>
  atom((get) => get($Messengers)[id])
);

export const $SelectedMessenger = atom((get) => {
  const { selectedMessengerId } = get($Ui);
  return get($Messenger(selectedMessengerId));
});
