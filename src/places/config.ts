import { ActivityName, ActivityType, PlaceId } from "../types.ts";
import { makeNameRecord, makeRecord } from "../util/make-record.ts";

export type ConfigActivityJob = {
  type: ActivityType.Job;
  name: ActivityName;
  level: number;
  duration: number;
  energy: number;
  placeId: PlaceId;
};

export type ConfigActivityRace = {
  type: ActivityType.Race;
  name: ActivityName;
  level: number;
  energy: number;
  duration: number;
  placeId: PlaceId;
  placeIdTo: PlaceId;
};

export type ConfigActivity = ConfigActivityJob | ConfigActivityRace;

export type ConfigPlace = {
  id: PlaceId;
  activities: Record<string, ConfigActivity>;
};

export type CONFIG_GRAPH_NODE = {
  id: PlaceId;
  edges: Partial<Record<PlaceId, number>>;
};

export const CONFIG_PLACE_GRAPH_NODE_LIST: CONFIG_GRAPH_NODE[] = [
  {
    id: PlaceId.Downtown,
    edges: {
      [PlaceId.Uptown]: 1,
    },
  },
  {
    id: PlaceId.Uptown,
    edges: {
      [PlaceId.Downtown]: 1.25,
    },
  },
];

export const CONFIG_PLACE_GRAPH = makeRecord(CONFIG_PLACE_GRAPH_NODE_LIST);

export const CONFIG_PLACE_LIST: ConfigPlace[] = [
  {
    id: PlaceId.Downtown,
    activities: makeNameRecord([
      {
        name: "Newspaper Delivery",
        placeId: PlaceId.Downtown,
        type: ActivityType.Job,
        energy: 1,
        duration: 10e3,
        level: 1,
      },
      {
        name: "Downtown Alleycat",
        placeId: PlaceId.Downtown,
        placeIdTo: PlaceId.Uptown,
        type: ActivityType.Race,
        energy: 3,
        duration: 25e3,
        level: 1,
      },
    ]),
  },
  {
    id: PlaceId.Uptown,
    activities: makeNameRecord([
      {
        name: "Package Delivery",
        placeId: PlaceId.Uptown,
        type: ActivityType.Job,
        energy: 2,
        duration: 18e3,
        level: 2,
      },
    ]),
  },
];

export const CONFIG_PLACES = makeRecord(CONFIG_PLACE_LIST);
