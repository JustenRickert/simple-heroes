export type MessengerId = `messenger-${number}`;

export enum Route {
  Activities = "Activities",
  Messengers = "Messengers",
}

export enum MessengerActivityType {
  Generation = "GENERATION",
  Race = "RACE",
}

export type MessengerActivityGeneration = {
  type: MessengerActivityType.Generation;
  startTime: number;
  // TODO(?) computed duration range instead?
  durationAvg: number;
  duration: number;
  money: number;
};

export type MessengerActivityRace = {
  type: MessengerActivityType.Race;
  startTime: number;
  durationAvg: number;
  duration: number;
};

export type MessengerActivity =
  | MessengerActivityGeneration
  | MessengerActivityRace;

export type Messenger = {
  id: MessengerId;
  activity: MessengerActivity;
};

export type Ui = {
  route: Route;
  selectedMessengerId: "" | MessengerId;
};

export type GameState = {
  money: number;
  activity: null | {
    startTime: number;
    duration: number;
    money: number;
  };
  messengers: Record<MessengerId, Messenger>;
  ui: Ui;
};

export type GameStateReducer = (state: GameState) => GameState;
