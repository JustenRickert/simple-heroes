import { atom, createStore } from "jotai";
import { atomFamily } from "jotai/utils";
import { Subject } from "rxjs";
import { makeHero } from "../hero/make-hero.ts";
import { activityRanges } from "../player/activity.ts";
import { makeQuest } from "../quest/make-quest.ts";
import { GameState, HeroId, QuestId } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { keys } from "../util/keys.ts";
import { mapRecord } from "../util/map-record.ts";
import { withDefaults } from "../util/with-defaults.ts";
import { makeDefaultState } from "./default-state.ts";
import { fail } from "../util/fail.ts";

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
    state.heroes = mapRecord(
      (messenger) => withDefaults(messenger, makeHero()),
      state.heroes
    );
    console.log("init", state.quests);
    console.log("this many %s quests", keys(state.quests).length);
    if (!keys(state.quests).length) {
      console.log("adding more!");
      [makeQuest(), makeQuest(), makeQuest()].forEach(
        (quest) => (state.quests[quest.id] = quest)
      );
    }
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

export const $Gold = atom((get) => get($GameState).gold);

export const $Spirit = atom((get) => get($GameState).spirit);

export const $Stats = atom((get) => get($GameState).stats);

export const $Heroes = atom((get) => get($GameState).heroes);

export const $HeroIds = atom((get) => keys(get($Heroes)));

export const $Hero = atomFamily((id: HeroId) =>
  atom((get) => get($Heroes)[id])
);
$Hero.setShouldRemove((_, heroId) => !(heroId in STORE.get($Heroes)));

export const $Quests = atom((get) => get($GameState).quests);

export const $Quest = atomFamily((questId: QuestId) =>
  atom((get) => {
    const quests = get($Quests);
    const quest = quests[questId];
    return quest;
  })
);
$Quest.setShouldRemove((_, questId) => !(questId in STORE.get($Quests)));

export const $SelectedHero = atom((get) => {
  const { selectedHeroId: selectedMessengerId } = get($Ui);
  invariant(
    selectedMessengerId,
    "There should be a `selectedHeroId` basically as soon as there are heroes able to be selected"
  );
  const heroes = get($Heroes);
  return heroes[selectedMessengerId];
});

export const $Ui = atom((get) => get($GameState).ui);

export const $PlayerActivityRanges = atom((get) =>
  activityRanges(get($GameState))
);

export const $Upgrades = atom((get) => get($GameState).upgrades);

export const $Achievements = atom((get) => get($GameState).achievements);
