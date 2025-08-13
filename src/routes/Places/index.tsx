import { useAtomValue } from "jotai";

import { CONFIG_PLACE_GRAPH, CONFIG_PLACES } from "../../places/config.ts";
import { $Places, $SelectedPlace } from "../../state/index.ts";
import { ActivityName, ActivityType, PlaceId } from "../../types-old.ts";
import { entries } from "../../util/entries.ts";
import { formatTime } from "../../util/format-time.ts";
import { PlacesSideNav } from "./PlacesSideNav.tsx";

function ActivityItem({
  placeId,
  name,
}: {
  placeId: PlaceId;
  name: ActivityName;
}) {
  const config = CONFIG_PLACES[placeId].activities[name];
  switch (config.type) {
    case ActivityType.Job:
      return (
        <>
          <h4>{config.name}</h4>
          <p>{config.type}</p>
          <p>
            level {config.level}, energy {config.energy},{" "}
            {formatTime(config.duration)}
          </p>
        </>
      );
    case ActivityType.Race:
      return (
        <>
          <h4>{config.name}</h4>
          <p>
            {config.type}, ends in {config.placeIdTo}
          </p>
          <p>
            level {config.level}, energy {config.energy},{" "}
            {formatTime(config.duration)}
          </p>
        </>
      );
  }
}

function ActivitiesList() {
  const place = useAtomValue($SelectedPlace);

  return (
    <div>
      <ul>
        {Object.values(CONFIG_PLACES[place.id].activities).map((config) => (
          <li key={config.name}>
            <ActivityItem placeId={place.id} name={config.name} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function NearbyPlaces() {
  const place = useAtomValue($SelectedPlace);
  const places = useAtomValue($Places);
  return (
    <ul>
      {entries(CONFIG_PLACE_GRAPH[place.id].edges).map(
        ([placeId, distance]) => (
          <li key={placeId}>
            {placeId}, {distance}mi
            {!places[placeId].unlocked ? " (locked)" : ""}
          </li>
        )
      )}
    </ul>
  );
}

function SelectedPlace() {
  const place = useAtomValue($SelectedPlace);
  return (
    <div>
      <h2>{place.id}</h2>

      <h3>Activities</h3>
      <ActivitiesList />

      <h3>Nearby places</h3>
      <NearbyPlaces />
    </div>
  );
}

export function PlacesRoute() {
  return (
    <>
      <PlacesSideNav />
      <SelectedPlace />
    </>
  );
}
