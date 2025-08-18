import { atom, createStore } from "jotai";
import { atomFamily } from "jotai/utils";
import { Subject } from "rxjs";

import {
  activityDurationRange,
  activityMoneyRange,
} from "../player/activity.ts";
import { GameState, MessengerId } from "../types.ts";
import { keys } from "../util/keys.ts";
import { withDefaults } from "../util/with-defaults.ts";
import { makeDefaultState } from "./default-state.ts";
import { invariant } from "../util/invariant.ts";
import { mapRecord } from "../util/map-record.ts";
import { makeMessenger } from "../messenger/make.ts";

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

export const $Activity = atom((get) => get($GameState).activity);

export const $Messengers = atom((get) => get($GameState).messengers);

export const $MessengerIds = atom((get) => keys(get($Messengers)));

export const $Messenger = atomFamily((id: MessengerId) =>
  atom((get) => get($Messengers)[id])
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

export const $PlayerActivityMoneyRange = atom((get) =>
  activityMoneyRange(get($GameState))
);

export const $PlayerActivityDurationRange = atom((get) =>
  activityDurationRange(get($GameState))
);

export const $Places = atom((get) => get($GameState).places);

// export const $Place = atomFamily((placeId: PlaceId) =>
//   atom((get) => get($Places)[placeId])
// );

// export const $SelectedPlace = atom((get) => {
//   const { selectedPlaceId } = get($Ui);
//   return get($Place(selectedPlaceId));
// });

// export const $UnlockedPlaceIdList = atom((get) => {
//   const places = get($Places);
//   return CONFIG_PLACE_LIST.filter((c) => places[c.id].unlocked).map(
//     (c) => c.id
//   );
// });

// export const $Messengers = atom((get) => get($GameState).messengers);

// // TODO will this work?
// export const $MessengerIdList = atom((get) => {
//   return Object.values(get($GameState).messengers).map(
//     (messenger) => messenger.id
//   );
// });

// export const $Messenger = atomFamily((id: MessengerId) =>
//   atom((get) => get($Messengers)[id])
// );

// export const $SelectedMessenger = atom((get) => {
//   const { selectedMessengerId } = get($Ui);
//   return get($Messenger(selectedMessengerId));
// });
