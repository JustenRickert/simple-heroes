import { atom, createStore } from "jotai";
import { atomFamily } from "jotai/utils";

import {
  CheckpointId,
  GameNotification,
  GameState,
  MessengerId,
} from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { mergeRight } from "../util/merge-right.ts";
import { withDefaults } from "../util/with-defaults.ts";
import { MANIFEST_IDS_BY_CHECKPOINT, ManifestId } from "./config-checkpoint.ts";
import { getStoredState, makeDefaultState } from "./default-state.ts";
import { makeMessenger } from "./messenger.ts";
import { groupBy, Observable } from "rxjs";
import { snapshot } from "node:test";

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

export function getGameState() {
  return STORE.get($State);
}

export function setGameState(reducer: (state: GameState) => GameState) {
  const state = reducer(getGameState());
  STORE.set($State, state);
}

export const $Notifications = atom((get) => get($State).notifications);

// export const notifications$ = new Observable<GameNotification>((subscriber) => {
//   const sent = new Set<number>();
//   const dispose = STORE.sub($Notifications, () => {
//     for (const n of STORE.get($Notifications)) {
//       if (sent.has(n.id)) return;
//       subscriber.next(n);
//       sent.add(n.id);
//     }
//   });
//   return () => {
//     dispose();
//   };
// });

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

export const $Messenger = atomFamily((id: MessengerId) =>
  atom((get) => {
    console.log("yeah?!", id);
    const m = get($Messengers).find((m) => m.id === id);
    invariant(m, {
      id,
      messengers: get($Messengers),
    });
    return m;
  })
);

export const $Checkpoints = atom((get) => get($State).checkpoints);

export const $Manifests = atom((get) => get($State).manifests);

export const $CheckpointList = atom((get) => Object.values(get($Checkpoints)));

export const $ManifestsList = atom((get) => Object.values(get($Manifests)));

export const $Manifest = atomFamily((id: ManifestId) =>
  atom((get) => get($Manifests)[id])
);

export const $ManifestListByCheckpoint = atomFamily((id: CheckpointId) =>
  atom((get) => {
    const manifests = get($Manifests);
    const manifestIds = MANIFEST_IDS_BY_CHECKPOINT[id];
    return manifestIds.map((id) => manifests[id]);
  })
);

export const $Checkpoint = atomFamily((id: CheckpointId) =>
  atom((get) => get($Checkpoints)[id])
);

if (import.meta.hot) {
  import.meta.hot.accept(() => {
    location.reload();
  });
}
