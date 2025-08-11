import { useEffect, useState } from "react";
import { interval } from "rxjs";

import {
  messengerActivityDurationJob,
  messengerActivityDurationRace,
  messengerActivityDurationTravel,
} from "../../state/messenger/activity-duration.ts";
import { ActivityType, Messenger } from "../../types.ts";
import { formatTime } from "../../util/format-time.ts";
import { NearbyActivityList } from "./NearbyActivityList.tsx";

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

export function MessengerActivity({ messenger }: { messenger: Messenger }) {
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
    case ActivityType.Race: {
      const since = Date.now() - messenger.activity.startTime;
      const duration = messengerActivityDurationRace(messenger);
      return (
        <>
          <p>
            Racing (~
            <Timer duration={duration - since} />)
          </p>
        </>
      );
    }
    case ActivityType.Rest: {
      const rested = messenger.energy === messenger.energyMax;
      return (
        <>
          <p>{rested ? "Rested" : "Resting"}</p>
          <h4>Nearby Activities</h4>
          <NearbyActivityList messenger={messenger} />
        </>
      );
    }
    case ActivityType.Travel: {
      const { placeIdTo, startTime, activityName } = messenger.activity;
      const since = Date.now() - startTime;
      const duration = messengerActivityDurationTravel(messenger);
      return (
        <>
          <p>
            Traveling to {placeIdTo} (<Timer duration={duration - since} />) for{" "}
            {activityName}
          </p>
        </>
      );
    }
  }
}
