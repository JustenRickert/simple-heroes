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
  travelMoney?: number;
};

export type Activity =
  | ActivityJob
  | ActivityRace
  | ActivityRest
  | ActivityTravel;

export enum GameNotificationType {
  RaceWon = "RACE_WON",
  Misc = "MISCELLANEOUS",
}

export type GameNotification =
  | {
      id: number;
      type: GameNotificationType.RaceWon;
      timestamp: number;
      messengerId: MessengerId;
      placeId: PlaceId;
      activityName: ActivityName;
    }
  | {
      id: number;
      type: GameNotificationType.Misc;
    };

export type Messenger = {
  id: MessengerId;
  activity: Activity;
  energy: number;
  energyMax: number;
  experience: number;
  level: number;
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
  money: number;
  // ui: Ui;
  // messengers: Record<MessengerId, Messenger>;
  // places: Record<PlaceId, Place>;
  // notifications: GameNotification[];
};

export type GameStateReducer = (state: GameState) => GameState;
