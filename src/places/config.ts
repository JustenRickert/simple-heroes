import { PlaceActivityName, PlaceId } from "../types.ts";
import { makeNameRecord, makeRecord } from "../util/make-record.ts";

export const PLACE_ID_LIST = Object.values(PlaceId);

export type ConfigPlaceActivity = {
  placeId: PlaceId;
  name: PlaceActivityName;
  duration: [number, number]; // [min, max]
};

export type ConfigPlace = {
  id: PlaceId;
  activities: Record<PlaceActivityName, ConfigPlaceActivity>;
};

function makeNameRecordWithPlaceId<T extends { name: string }>(
  placeId: PlaceId,
  ts: T[]
) {
  return makeNameRecord(
    ts.map((t) => ({
      placeId,
      ...t,
    }))
  );
}

/**
 * TODO Do we really care about the places? Honestly, I think we could just use
 * reasonable filters instead. It makes this a bit less confusing. We would also
 * no longer need this weird utility function. Yeah let's do that when we come
 * back this.
 */
export const CONFIG_PLACE_LIST: ConfigPlace[] = [
  {
    id: PlaceId.Downtown,
    activities: makeNameRecordWithPlaceId(PlaceId.Downtown, [
      {
        name: "Downtown Alleycat",
        duration: [25e3, 35e3],
      },
    ]),
  },
  {
    id: PlaceId.Uptown,
    activities: makeNameRecordWithPlaceId(PlaceId.Uptown, []),
  },
  {
    id: PlaceId.Midtown,
    activities: makeNameRecordWithPlaceId(PlaceId.Midtown, []),
  },
];

export const CONFIG_ACTIVITY_LIST_BY_PLACE_ID = CONFIG_PLACE_LIST.reduce(
  (record, config) => {
    record[config.id] = Object.values(config.activities);
    return record;
  },
  {} as Record<PlaceId, ConfigPlaceActivity[]>
);

export const CONFIG_PLACES = makeRecord(CONFIG_PLACE_LIST);
