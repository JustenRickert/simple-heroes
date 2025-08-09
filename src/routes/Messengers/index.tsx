import { useAtomValue } from "jotai";
import { useEffect, useState } from "react";
import { interval } from "rxjs";

import { $SelectedMessenger } from "../../state/index.ts";
import {
  messengerActivityDurationJob,
  messengerActivityDurationRace,
} from "../../state/messenger/activity-duration.ts";
import { ActivityType, Messenger } from "../../types.ts";
import { formatTime } from "../../util/format-time.ts";
import { SideNav } from "./SideNav.tsx";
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
    case ActivityType.Race: {
      const since = Date.now() - messenger.activity.startTime;
      const duration = messengerActivityDurationRace(messenger);
      return (
        <>
          <p>Racing</p>
          <Timer duration={duration - since} />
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
      <p>{messenger.activity.placeId}</p>
      <p>
        Energy {messenger.energy}/{messenger.energyMax}
      </p>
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
