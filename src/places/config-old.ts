import {
  ActivityName,
  ActivityType,
  PlaceId,
  TerrainType,
} from "../types-old.ts";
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
  //
  cost: number;
  duration: number;
  energy: number;
  level: number;
  placeId: PlaceId;
  placeIdTo: PlaceId;
};

export type ConfigActivity = ConfigActivityJob | ConfigActivityRace;

export type ConfigPlace = {
  id: PlaceId;
  activities: Record<string, ConfigActivity>;
  terrainType: TerrainType;
  defaultUnlocked?: true;
};

export type GraphNodeDistance = number;

export type CONFIG_GRAPH_NODE = {
  id: PlaceId;
  edges: Partial<Record<PlaceId, GraphNodeDistance>>;
};

export const CONFIG_PLACE_GRAPH_NODE_LIST: CONFIG_GRAPH_NODE[] = [
  {
    id: PlaceId.Downtown,
    edges: {
      [PlaceId.Uptown]: 1,
      [PlaceId.Luce]: 2.5,
    },
  },
  {
    id: PlaceId.Uptown,
    edges: {
      [PlaceId.Downtown]: 1.25,
    },
  },
  {
    id: PlaceId.Luce,
    edges: {
      [PlaceId.Uptown]: 3,
    },
  },
];

export const CONFIG_PLACE_GRAPH = makeRecord(CONFIG_PLACE_GRAPH_NODE_LIST);

export const CONFIG_PLACE_LIST: ConfigPlace[] = [
  {
    id: PlaceId.Downtown,
    defaultUnlocked: true,
    terrainType: TerrainType.City,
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
        cost: 10,
        energy: 3,
        duration: 15e3,
        level: 1,
      },
    ]),
  },
  {
    id: PlaceId.Uptown,
    terrainType: TerrainType.City,
    activities: makeNameRecord([
      {
        name: "Package Delivery",
        placeId: PlaceId.Uptown,
        type: ActivityType.Job,
        energy: 2,
        duration: 18e3,
        level: 2,
      },
      {
        type: ActivityType.Race,
        name: "Gravel Grinder",
        cost: 50,
        duration: 35e3,
        energy: 8,
        level: 3,
        placeId: PlaceId.Uptown,
        placeIdTo: PlaceId.Luce,
      },
    ]),
  },
  {
    id: PlaceId.Luce,
    terrainType: TerrainType.Gravel,
    activities: makeNameRecord([
      {
        name: "Mail Delivery",
        placeId: PlaceId.Luce,
        type: ActivityType.Job,
        energy: 5,
        duration: 40e3,
        level: 3,
      },
    ]),
  },
];

export const CONFIG_PLACES = makeRecord(CONFIG_PLACE_LIST);
