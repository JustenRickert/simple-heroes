import { useMemo } from "react";
import { match, P } from "ts-pattern";
import { useAtomValue } from "jotai";

import {
  CONFIG_PLACE_GRAPH,
  CONFIG_PLACES,
  ConfigActivity,
} from "../../places/config.ts";
import {
  $Money,
  $Places,
  $SelectedMessenger,
  setGameState,
} from "../../state/index.ts";
import {
  activityDuration,
  activityDurationTravel,
} from "../../state/messenger/activity-duration.ts";
import { setMessengerActivity } from "../../state/reducers/messenger-activity.ts";
import { ActivityType, Messenger } from "../../types-old.ts";
import { formatTime } from "../../util/format-time.ts";
import { invariant } from "../../util/invariant.ts";
import { keys } from "../../util/keys.ts";
import { raceWinChance } from "../../state/messenger/race-win-chance.ts";
import { formatPercentage } from "../../util/format-percentage.ts";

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

function ActivityButton({ config }: { config: ConfigActivity }) {
  const money = useAtomValue($Money);
  const messenger = useAtomValue($SelectedMessenger);

  const duration = config.duration;
  const travelDuration =
    config.placeId === messenger.activity.placeId
      ? undefined
      : activityDurationTravel(messenger, config);

  const nameEl = (
    <p>
      {config.name}
      {config.placeId !== messenger.activity.placeId
        ? ` (${config.placeId})`
        : ""}
    </p>
  );

  const durationEl = duration && (
    <p>
      {formatTime(duration)}
      {travelDuration && ` (${formatTime(travelDuration)} travel)`},{" "}
      {config.energy} energy
    </p>
  );

  const handleStartActivity = (config: ConfigActivity) => {
    setGameState(setMessengerActivity(messenger.id, config));
  };

  switch (config.type) {
    case ActivityType.Job: {
      const disabled = messenger.energy < config.energy;
      return (
        <button
          disabled={disabled}
          type="button"
          onClick={() => handleStartActivity(config)}
        >
          {nameEl}
          {durationEl}
        </button>
      );
    }
    case ActivityType.Race: {
      const disabled = messenger.energy < config.energy || config.cost > money;

      const raceInfoEl = (
        <p>
          ${config.cost}, {formatPercentage(raceWinChance(messenger, config))}
        </p>
      );

      return (
        <button
          disabled={disabled}
          type="button"
          onClick={() => handleStartActivity(config)}
        >
          {nameEl}
          {durationEl}
          {raceInfoEl}
        </button>
      );
    }
  }
}

export function NearbyActivityList({ messenger }: { messenger: Messenger }) {
  const configActivities = useNearbyActivitiesList(messenger);

  return (
    <ul>
      {configActivities.map((config) => (
        <li key={config.name}>
          <ActivityButton config={config} />
        </li>
      ))}
    </ul>
  );
}
