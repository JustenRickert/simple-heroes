export type MessengerId = `messenger-${number}`;

export enum PlaceId {
  Downtown = "Downtown",
}

export type ActivityName = string;

export type Place = {
  id: PlaceId;
};

export enum ActivityType {
  Job = "Job",
  Race = "Race",
  Rest = "Rest",
  Travel = "Travel",
}

export type ActivityJob = {
  type: ActivityType.Job;
  name: ActivityName;
  placeId: PlaceId;
  startTime: number;
};

export type ActivityRace = {
  type: ActivityType.Race;
};

export type ActivityRest = {
  type: ActivityType.Rest;
  placeId: PlaceId;
  startTime: number;
};

export type ActivityTravel = {
  type: ActivityType.Travel;
};

export type Activity =
  | ActivityJob
  | ActivityRace
  | ActivityRest
  | ActivityTravel;

export type Messenger = {
  id: MessengerId;
  money: number;
  experience: number;
  level: number;
  // TODO(!)
  // energy: number;
  // energyMax: number;
  activity: Activity;
};

export enum RouteId {
  Messengers = "Messengers",
  Places = "Places",
}

export type Ui = {
  routeId: RouteId;
  selectedMessengerId: MessengerId;
  selectedPlaceId: PlaceId;
};

export type GameState = {
  ui: Ui;
  messengers: Record<MessengerId, Messenger>;
  places: Record<PlaceId, Place>;
};

export type GameStateReducer = (state: GameState) => GameState;
