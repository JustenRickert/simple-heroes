import { useAtomValue } from "jotai";

import { $SelectedMessenger, $Ui, setGameState } from "../../state/index.ts";
import { updateUi } from "../../state/reducers/update-ui.ts";
import {
  MessengerActivity,
  MessengerActivityType,
  MessengerPanelType,
} from "../../types.ts";
import { formatTime } from "../../util/format-time.ts";
import { styles } from "../../util/styles.ts";
import { Progress } from "../../components/Progress.tsx";
import { MessengerPanelPlaces } from "./MessengerPanelPlaces.tsx";
import { MessengerPanelUpgrades } from "./MessengerPanelUpgrades.tsx";
import { levelUpExperienceCost } from "../../messenger/level-up-experience-cost.ts";
import { levelUpMessenger } from "../../messenger/reducers/index.ts";

function MessengerActivityStatsTable({
  activity,
}: {
  activity: MessengerActivity;
}) {
  switch (activity.type) {
    case MessengerActivityType.Generation:
      return (
        <table className="stats-table">
          <tbody>
            <tr>
              <th>Time</th>
              <td>{formatTime(activity.duration)}</td>
            </tr>
            <tr>
              <th>Money</th>
              <td>${activity.money}</td>
            </tr>
          </tbody>
        </table>
      );

    case MessengerActivityType.Place:
      return (
        <table className="stats-table">
          <tbody>
            <tr>
              <th>Time</th>
              <td>{formatTime(activity.duration)}</td>
            </tr>
            <tr>
              <th>Experience</th>
              <td>{activity.experience}xp</td>
            </tr>
          </tbody>
        </table>
      );
  }
}

function MessengerLevelCard() {
  const messenger = useAtomValue($SelectedMessenger);
  const cost = levelUpExperienceCost(messenger);
  return (
    <div className="card messenger-level-card">
      <table className="stats-table">
        <tbody>
          <tr>
            <th>Level</th>
            <td>{messenger.level}</td>
          </tr>
          <tr>
            <th>Experience</th>
            <td>{messenger.experience}</td>
          </tr>
          <tr>
            <th>to level</th>
            <td>{cost}</td>
          </tr>
        </tbody>
      </table>

      <button
        disabled={messenger.experience < cost}
        type="button"
        onClick={() => setGameState(levelUpMessenger(messenger.id))}
      >
        Level up
      </button>
    </div>
  );
}

function MessengerActivityCard() {
  const messenger = useAtomValue($SelectedMessenger);
  return (
    <div className="card messenger-activity-card">
      <MessengerActivityStatsTable activity={messenger.activity} />
      <Progress activity={messenger.activity} />
    </div>
  );
}

function MessengerPanelTabs() {
  const ui = useAtomValue($Ui);
  return (
    <div>
      {[MessengerPanelType.Places, MessengerPanelType.Upgrades].map(
        (messengerPanel) => (
          <button
            key={messengerPanel}
            className={styles({
              selected: messengerPanel === ui.selectedMessengerPanel,
            })}
            type="button"
            onClick={() =>
              setGameState(
                updateUi({
                  selectedMessengerPanel: messengerPanel,
                })
              )
            }
          >
            {messengerPanel}
          </button>
        )
      )}
    </div>
  );
}

function MessengerPanelSwitch() {
  const ui = useAtomValue($Ui);
  switch (ui.selectedMessengerPanel) {
    case MessengerPanelType.Upgrades:
      return <MessengerPanelUpgrades />;
    case MessengerPanelType.Places:
      return <MessengerPanelPlaces />;
  }
}

function MessengerPanel() {
  return (
    <div className="card messenger-panel">
      <MessengerPanelTabs />
      <MessengerPanelSwitch />
    </div>
  );
}

export function MessengerOverview() {
  const messenger = useAtomValue($SelectedMessenger);
  return (
    <section className="messenger-overview">
      <h3>{messenger.id.slice(10)}</h3>
      {Object.keys(messenger.upgrades)}
      <div className="messenger-stats">
        <MessengerLevelCard />
        <MessengerActivityCard />
      </div>
      <MessengerPanel />
    </section>
  );
}
