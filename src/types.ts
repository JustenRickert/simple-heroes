export type MessengerId = `messenger-${number}`;

export enum PlaceId {
  Downtown = "Downtown",
  Uptown = "Uptown",
  Luce = "Luce",
}

export type ActivityName = string;

export type Place = {
  id: PlaceId;
  unlocked: boolean;
};

export enum TerrainType {
  City = "City",
  Gravel = "gravel",
  Mountain = "Mountain",
  Rainy = "Rainy",
  Windy = "Windy",
  Woods = "Woods",
}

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

export enum MessengerNotificationType {
  RaceResult = "RACE_RESULT",
  Misc = "MISCELLANEOUS",
}

export type MessengerNotification =
  | {
      id: number;
      type: MessengerNotificationType.RaceResult;
      timestamp: number;
      won: boolean;
      placeId: PlaceId;
      activityName: ActivityName;
    }
  | {
      id: number;
      type: MessengerNotificationType.Misc;
    };

export type Messenger = {
  id: MessengerId;
  activity: Activity;
  energy: number;
  energyMax: number;
  experience: number;
  level: number;
  money: number;
  notifications: MessengerNotification[];
  terrainAdaptation: null | { type: TerrainType };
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
