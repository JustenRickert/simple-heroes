import "./index.css";

import { useAtomValue } from "jotai";

import { Progress } from "../../components/Progress.tsx";
import { experienceToNextLevel } from "../../messenger/experience-to-next-level.ts";
import { levelUpMessenger } from "../../messenger/reducers/level-up-messenger.ts";
import { $SelectedMessenger, setGameState } from "../../state/index.ts";
import { MessengerActivity, MessengerActivityType } from "../../types.ts";
import { formatTime } from "../../util/format-time.ts";
import { MessengerActivities } from "./CardMessengerActivities.tsx";

function ActivityTableSwitch({ activity }: { activity: MessengerActivity }) {
  switch (activity.type) {
    case MessengerActivityType.Work:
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

    case MessengerActivityType.Event:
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

function CardMessengerActivityTable() {
  const messenger = useAtomValue($SelectedMessenger);
  return (
    <div className="card messenger-activity-table">
      <ActivityTableSwitch activity={messenger.activity} />
      <Progress activity={messenger.activity} />
    </div>
  );
}

function CardMessengerDetailsTable() {
  const messenger = useAtomValue($SelectedMessenger);
  const experienceNeeded = experienceToNextLevel(messenger);
  return (
    <div className="card messenger-details-table">
      <table className="stats-table">
        <tbody>
          <tr>
            <th>Level</th>
            <td>{messenger.level}</td>
          </tr>
          <tr>
            <th>Experience</th>
            <td>{messenger.experience}xp</td>
          </tr>
          <tr>
            <th align="right">until next</th>
            <td>{Math.max(0, experienceNeeded - messenger.experience)}xp</td>
          </tr>
        </tbody>
      </table>

      <button
        type="button"
        disabled={experienceNeeded > messenger.experience}
        onClick={() => setGameState(levelUpMessenger(messenger.id))}
      >
        level up
      </button>
    </div>
  );
}

export function RouteMessenger() {
  const messenger = useAtomValue($SelectedMessenger);
  return (
    <div className="route-messenger">
      <h2>Messenger {messenger.id.slice(10)}</h2>
      <CardMessengerActivityTable />

      <h3>Details</h3>
      <CardMessengerDetailsTable />

      <h3>Activities</h3>
      <MessengerActivities />
    </div>
  );
}
