import { useEffect, useState } from "react";
import { interval } from "rxjs";

import {
  activityDurationJob,
  activityDurationRace,
  activityDurationTravel,
} from "../../state/messenger/activity-duration.ts";
import { ActivityType, Messenger } from "../../types-old.ts";
import { formatTime } from "../../util/format-time.ts";
import { NearbyActivityList } from "./NearbyActivityList.tsx";
import { Timer } from "../../components/Timer.tsx";

export function MessengerActivity({ messenger }: { messenger: Messenger }) {
  switch (messenger.activity.type) {
    case ActivityType.Job: {
      const since = Date.now() - messenger.activity.startTime;
      const duration = activityDurationJob(messenger);
      return (
        <>
          <p>Working</p>
          <Timer duration={duration - since} />
        </>
      );
    }
    case ActivityType.Race: {
      const since = Date.now() - messenger.activity.startTime;
      const duration = activityDurationRace(messenger);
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
      const duration = activityDurationTravel(messenger);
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
