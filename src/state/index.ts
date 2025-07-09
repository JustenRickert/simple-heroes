import { atom, DefaultValue, selector, selectorFamily } from "recoil";

import type { GameState, Messenger, MessengerId } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { makeDefaultState } from "./default-state.ts";

export const $State = atom<GameState>({
  key: "state",
  default: makeDefaultState(),
  effects: [
    // function createRandomMessenger({ setSelf }) {
    //   setInterval(() => {
    //     setSelf((state) => {
    //       invariant(!(state instanceof DefaultValue));
    //       return {
    //         ...state,
    //         messengers: state.messengers.concat({
    //           id: `messenger-${uniqueId()}`,
    //           value: 0,
    //         }),
    //       };
    //     });
    //   }, 3e3);
    // },
  ],
});

export const $Messengers = selector<Messenger[]>({
  key: "messengers",
  get: ({ get }) => {
    return get($State).messengers;
  },
  set: ({ set }, messengers) => {
    invariant(!(messengers instanceof DefaultValue));
    set($State, (state) => ({
      ...state,
      messengers,
    }));
  },
});

export const $MessengerIds = selector<MessengerId[]>({
  key: "messenger_ids",
  get: ({ get }) => {
    return get($Messengers).map((m) => m.id);
  },
});

export const $Messenger = selectorFamily<Messenger, MessengerId>({
  key: "messengers",
  get:
    (id) =>
    ({ get }) => {
      const state = get($State);
      const messenger = state.messengers.find((m) => m.id === id);
      invariant(messenger);
      return messenger;
    },
  set:
    (id) =>
    ({ set }, messenger) => {
      invariant(!(messenger instanceof DefaultValue));
      set($Messengers, (messengers) =>
        messengers.map((m) => (m.id === id ? messenger : m))
      );
    },
});
