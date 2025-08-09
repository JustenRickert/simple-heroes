export type MessengerId = `messenger-${number}`;

export enum PlaceId {
  Downtown = "Downtown",
  Uptown = "Uptown",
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
  name: ActivityName;
  startTime: number;
  // Needed to find the relevant `ConfigActivity`
  placeId: PlaceId;
};

export type ActivityRest = {
  type: ActivityType.Rest;
  placeId: PlaceId;
  startTime: number;
};

// TODO should travelling cost energy? How? Maybe it's good enough that
// travelling doesn't restore Energy
export type ActivityTravel = {
  type: ActivityType.Travel;
  startTime: number;
  placeId: PlaceId;
  placeIdTo: PlaceId;
  activityName: ActivityName;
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
  energy: number;
  energyMax: number;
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
