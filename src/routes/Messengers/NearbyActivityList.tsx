import { useMemo } from "react";
import { match, P } from "ts-pattern";
import { useAtomValue } from "jotai";

import {
  CONFIG_PLACE_GRAPH,
  CONFIG_PLACES,
  ConfigActivity,
} from "../../places/config.ts";
import { $Places, setGameState } from "../../state/index.ts";
import {
  messengerActivityDuration,
  messengerActivityDurationTravel,
} from "../../state/messenger/activity-duration.ts";
import { setMessengerActivity } from "../../state/reducers/messenger-activity.ts";
import { ActivityType, Messenger } from "../../types.ts";
import { formatTime } from "../../util/format-time.ts";
import { invariant } from "../../util/invariant.ts";
import { keys } from "../../util/keys.ts";

function useNearbyActivitiesList(messenger: Messenger) {
  invariant(messenger.activity.type === ActivityType.Rest);
  const { placeId } = messenger.activity;
  const places = useAtomValue($Places);

  const activities = useMemo(() => {
    console.log("activties", {
      places,
      placeId,
    });
    const currentPlaceActivities = Object.values(
      CONFIG_PLACES[placeId].activities
    );
    const adjacentPlaceActivities = keys(CONFIG_PLACE_GRAPH[placeId].edges)
      .filter((placeId) => places[placeId].unlocked)
      .flatMap((placeId) => Object.values(CONFIG_PLACES[placeId].activities));
    return [...currentPlaceActivities, ...adjacentPlaceActivities];
  }, [placeId, places]);

  return activities;
}

export function NearbyActivityList({ messenger }: { messenger: Messenger }) {
  const configActivities = useNearbyActivitiesList(messenger);

  const handleStartActivity = (config: ConfigActivity) => {
    setGameState(setMessengerActivity(messenger.id, config));
  };

  return (
    <ul>
      {configActivities.map((config) => {
        const travelDuration =
          config.placeId === messenger.activity.placeId
            ? undefined
            : messengerActivityDurationTravel(messenger, config);
        const duration = messengerActivityDuration(messenger, config);
        const disabled = match(config)
          .with(
            { type: P.union(ActivityType.Job, ActivityType.Race) },
            (config) => messenger.energy < config.energy
          )
          // TODO
          .otherwise(() => true);
        return (
          <li key={config.name}>
            <button
              disabled={disabled}
              type="button"
              onClick={() => handleStartActivity(config)}
            >
              <p>
                {config.name}
                {config.placeId !== messenger.activity.placeId
                  ? ` (${config.placeId})`
                  : ""}
              </p>
              {duration && (
                <p>
                  {formatTime(duration)}
                  {travelDuration &&
                    ` (${formatTime(travelDuration)} travel)`}, {config.energy}{" "}
                  energy
                </p>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
