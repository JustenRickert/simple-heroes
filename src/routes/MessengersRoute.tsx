import { useAtomValue } from "jotai";
import { useMemo } from "react";

import { ConfigActivity, CONFIG_PLACES } from "../places/config.ts";
import {
  $Messenger,
  $MessengerIdList,
  $SelectedMessenger,
  setGameState,
} from "../state/index.ts";
import { updateUi } from "../state/reducers/update-ui.ts";
import { ActivityType, Messenger, MessengerId } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { setMessengerActivityJob } from "../state/reducers/set-messenger-activity.ts";

function SideBarItem({ messengerId }: { messengerId: MessengerId }) {
  const messenger = useAtomValue($Messenger(messengerId));

  const handleClick = () =>
    setGameState(
      updateUi({
        selectedMessengerId: messengerId,
      })
    );

  return (
    <li>
      <button type="button" onClick={handleClick}>
        {messenger.id.slice(10)}
      </button>
    </li>
  );
}

function SideNav() {
  const messengerIds = useAtomValue($MessengerIdList);
  return (
    <nav>
      <ul>
        {messengerIds.map((id) => (
          <SideBarItem key={id} messengerId={id} />
        ))}
      </ul>
    </nav>
  );
}

function useNearbyActivitiesList(messenger: Messenger) {
  invariant(messenger.activity.type === ActivityType.Rest);
  const { placeId } = messenger.activity;
  const activities = useMemo(
    () => CONFIG_PLACES[placeId].activities,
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
      {configActivities.map((config) => (
        <li key={config.name}>
          <button type="button" onClick={() => handleStartActivity(config)}>
            {config.name}
          </button>
        </li>
      ))}
    </ul>
  );
}

function MessengerActivity({ messenger }: { messenger: Messenger }) {
  switch (messenger.activity.type) {
    case ActivityType.Job:
      return <p>Working</p>;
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
        {messenger.energy}/{messenger.energyMax} energy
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
