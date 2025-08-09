import { ActivityName, ActivityType, PlaceId } from "../types.ts";
import { makeRecord } from "../util/make-record.ts";

export type ConfigActivityJob = {
  name: ActivityName;
  type: ActivityType.Job;
  level: number;
  placeId: PlaceId;
};

export type ConfigActivityRace = {
  name: ActivityName;
  type: ActivityType.Race;
  level: number;
  placeIdFrom: PlaceId;
  placeIdTo: PlaceId;
};

export type ConfigActivity = ConfigActivityJob | ConfigActivityRace;

export type ConfigPlace = {
  id: PlaceId;
  activities: ConfigActivity[];
};

export const CONFIG_PLACE_LIST: ConfigPlace[] = [
  {
    id: PlaceId.Downtown,
    activities: [
      {
        name: "Newspaper Delivery",
        placeId: PlaceId.Downtown,
        type: ActivityType.Job,
        level: 1,
      },
    ],
  },
];

export const CONFIG_PLACES = makeRecord(CONFIG_PLACE_LIST);
