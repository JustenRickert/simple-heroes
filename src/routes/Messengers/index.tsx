import { useAtomValue } from "jotai";

import { $SelectedMessenger, setGameState } from "../../state/index.ts";
import { levelUpExperienceCost } from "../../state/messenger/level-up-experience-cost.ts";
import {
  ActivityType,
  Messenger,
  MessengerNotification,
  MessengerNotificationType,
} from "../../types.ts";
import { MessengerActivity } from "./MessengerActivity.tsx";
import { SideNav } from "./SideNav.tsx";
import { CONFIG_PLACES } from "../../places/config.ts";
import { invariant } from "../../util/invariant.ts";
import { levelUpMessenger } from "../../state/reducers/level-up-messenger.ts";

function MessengerUpgrade({ messenger }: { messenger: Messenger }) {
  const handleLevelup = () => {
    setGameState(levelUpMessenger(messenger.id));
  };

  return (
    <div>
      <button
        type="button"
        disabled={messenger.experience < levelUpExperienceCost(messenger)}
        onClick={() => handleLevelup()}
      >
        level up
      </button>
    </div>
  );
}

function MessengerNotificationItem({
  notification,
}: {
  notification: MessengerNotification;
}) {
  switch (notification.type) {
    case MessengerNotificationType.RaceResult: {
      const activity =
        CONFIG_PLACES[notification.placeId].activities[
          notification.activityName
        ];
      invariant(activity.type === ActivityType.Race);
      if (notification.won)
        return (
          <>
            Messenger won their race! ({activity.placeId}-&gt;
            {activity.placeIdTo} {activity.name})
          </>
        );
      return <>Messenger lost their race :(</>;
    }
    case MessengerNotificationType.Misc:
      return <>TODO</>;
  }
}

function MessengerNotifications({ messenger }: { messenger: Messenger }) {
  if (!messenger.notifications.length)
    return <div>None. Try to win a race!</div>;
  return (
    <div>
      <ul>
        {messenger.notifications.map((notification) => (
          <li key={notification.id}>
            <MessengerNotificationItem notification={notification} />{" "}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SelectedMessenger() {
  const messenger = useAtomValue($SelectedMessenger);

  return (
    <section>
      <h3>{messenger.id}</h3>
      <p>level {messenger.level}</p>

      <h4>Notifications</h4>
      <MessengerNotifications messenger={messenger} />

      <h4>Upgrades</h4>
      <MessengerUpgrade messenger={messenger} />

      <h4>Stats</h4>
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
