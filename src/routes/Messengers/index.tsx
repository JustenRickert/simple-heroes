import { useAtomValue } from "jotai";
import { useEffect, useMemo, useState } from "react";

import { CONFIG_PLACES, ConfigActivity } from "../../places/config.ts";
import { $SelectedMessenger, setGameState } from "../../state/index.ts";
import {
  messengerActivityDuration,
  messengerActivityDurationJob,
} from "../../state/messenger/activity-duration.ts";
import { setMessengerActivityJob } from "../../state/reducers/set-messenger-activity.ts";
import { ActivityType, Messenger } from "../../types.ts";
import { formatTime } from "../../util/format-time.ts";
import { invariant } from "../../util/invariant.ts";
import { SideNav } from "./SideNav.tsx";
import { interval } from "rxjs";

function useNearbyActivitiesList(messenger: Messenger) {
  invariant(messenger.activity.type === ActivityType.Rest);
  const { placeId } = messenger.activity;
  const activities = useMemo(
    () => Object.values(CONFIG_PLACES[placeId].activities),
    [placeId]
  );
  return activities;
}

function NearbyActivityList({ messenger }: { messenger: Messenger }) {
  const configActivities = useNearbyActivitiesList(messenger);

  const handleStartActivity = (config: ConfigActivity) => {
    switch (config.type) {
      case ActivityType.Job:
        return setGameState(setMessengerActivityJob(messenger.id, config));
      default:
        throw new Error("Not handled");
    }
  };

  return (
    <ul>
      {configActivities.map((config) => {
        const duration = messengerActivityDuration(messenger, config);
        return (
          <li key={config.name}>
            <button type="button" onClick={() => handleStartActivity(config)}>
              <p>{config.name}</p>
              {duration && <p>{formatTime(duration)}</p>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function Timer({ duration }: { duration: number }) {
  const [remaining, setRemaining] = useState(duration);
  useEffect(() => {
    setRemaining(duration);
  }, [duration]);
  useEffect(() => {
    const start = Date.now();
    const sub = interval(100).subscribe(() => {
      const since = Date.now() - start;
      setRemaining(duration - since);
    });
    return () => {
      sub.unsubscribe();
    };
  }, [duration]);
  return formatTime(remaining);
}

function MessengerActivity({ messenger }: { messenger: Messenger }) {
  switch (messenger.activity.type) {
    case ActivityType.Job: {
      const since = Date.now() - messenger.activity.startTime;
      const duration = messengerActivityDurationJob(messenger);
      return (
        <>
          <p>Working</p>
          <Timer duration={duration - since} />
        </>
      );
    }
    case ActivityType.Race:
      return <p>Racing</p>;
    case ActivityType.Rest:
      return (
        <>
          <p>Resting</p>
          <h4>Nearby Activities</h4>
          <NearbyActivityList messenger={messenger} />
        </>
      );
    case ActivityType.Travel:
      return <p>Traveling</p>;
  }
}

function SelectedMessenger() {
  const messenger = useAtomValue($SelectedMessenger);

  return (
    <section>
      <h3>{messenger.id}</h3>
      <p>level {messenger.level}</p>
      <p>
        ${messenger.money}, {messenger.experience} exp
      </p>
      <MessengerActivity messenger={messenger} />
    </section>
  );
}

export function MessengersRoute() {
  return (
    <div className="route">
      <SideNav />
      <SelectedMessenger />
    </div>
  );
}
