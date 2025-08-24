import { atom, createStore } from "jotai";
import { atomFamily } from "jotai/utils";
import { Subject } from "rxjs";

import { makeMessenger } from "../messenger/make-messenger.ts";
import { activityRanges } from "../player/activity.ts";
import { GameState, MessengerId } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { keys } from "../util/keys.ts";
import { mapRecord } from "../util/map-record.ts";
import { withDefaults } from "../util/with-defaults.ts";
import { makeDefaultState } from "./default-state.ts";

export const LOCAL_STORAGE_KEY = "state";

export const STORE = createStore();

function getStoredState(): GameState | null {
  return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? "null");
}

function makeInitialState() {
  const storedState = getStoredState();
  if (storedState) {
    const defaultState = makeDefaultState();
    const state = withDefaults(storedState, defaultState);
    state.messengers = mapRecord(
      (messenger) => withDefaults(messenger, makeMessenger()),
      state.messengers
    );
    return state;
  }
  return makeDefaultState();
}

const STATE$ = new Subject<GameState>();

export function getGameStateSubject() {
  return STATE$;
}

export function getGameStateStream() {
  return STATE$.asObservable();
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

export const $Money = atom((get) => get($GameState).money);

export const $Stats = atom((get) => get($GameState).stats);

export const $Activity = atom((get) => get($GameState).activity);

export const $Messengers = atom((get) => get($GameState).messengers);

export const $MessengerIds = atom((get) => keys(get($Messengers)));

export const $Messenger = atomFamily((id: MessengerId) =>
  atom((get) => get($Messengers)[id])
);

$Messenger.setShouldRemove(
  (_, messengerId) => !(messengerId in STORE.get($Messengers))
);

export const $SelectedMessenger = atom((get) => {
  const { selectedMessengerId } = get($Ui);
  invariant(
    selectedMessengerId,
    "There should be a selected messenger id basically as soon as there are messengers able to be selected"
  );
  const messengers = get($Messengers);
  return messengers[selectedMessengerId];
});

export const $Ui = atom((get) => get($GameState).ui);

export const $PlayerActivityRanges = atom((get) =>
  activityRanges(get($GameState))
);

export const $Upgrades = atom((get) => get($GameState).upgrades);

export const $Achievements = atom((get) => get($GameState).achievements);
