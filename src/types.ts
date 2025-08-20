import { ConfigMessengerUpgradeId } from "./messenger/config.ts";
import { ConfigPlayerUpgradeId } from "./player/config.ts";

export type MessengerId = `messenger-${number}`;

export enum PlaceId {
  Downtown = "Downtown",
  Uptown = "Uptown",
  Midtown = "Midtown",
}

export type PlaceActivityName = string;

export enum Route {
  Player = "Player",
  Messengers = "Messengers",
}

export type PlayerActivity = {
  startTime: number;
  duration: number;
  money: number;
};

export enum MessengerActivityType {
  Generation = "GENERATION",
  Place = "PLACE",
}

export type MessengerActivityGeneration = {
  type: MessengerActivityType.Generation;
  startTime: number;
  duration: number;
  money: number;
};

export type MessengerActivityPlace = {
  type: MessengerActivityType.Place;
  activityPlaceId: PlaceId;
  activityName: PlaceActivityName;
  startTime: number;
  duration: number;
  experience: number;
};

export type MessengerActivity =
  | MessengerActivityGeneration
  | MessengerActivityPlace;

export type Messenger = {
  id: MessengerId;
  activity: MessengerActivity;
  experience: number;
  level: number;
  upgrades: Partial<Record<ConfigMessengerUpgradeId, true>>;
};

export enum MessengerPanelType {
  Upgrades = "UPGRADES",
  Places = "PLACES",
}

export type Ui = {
  route: Route;
  selectedMessengerId: "" | MessengerId;
  selectedMessengerPanel: MessengerPanelType;
  selectedPlaceId: PlaceId;
};

export type Place = {
  id: PlaceId;
  unlocked: boolean;
};

export type GameState = {
  money: number;
  stats: {
    money_alltime: number;
  };
  upgrades: Record<ConfigPlayerUpgradeId, boolean>;
  activity: null | PlayerActivity;
  places: Record<PlaceId, Place>;
  messengers: Record<MessengerId, Messenger>;
  ui: Ui;
};

export type GameStateReducer = (state: GameState) => GameState;
