import { useAtomValue } from "jotai";
import {
  $MessengerIds,
  $Messengers,
  $Ui,
  setGameState,
} from "../../state/index.ts";
import { invariant } from "../../util/invariant.ts";
import {
  Messenger,
  MessengerActivity,
  MessengerActivityType,
  MessengerId,
  Route,
} from "../../types.ts";
import { updateUi } from "../../state/reducers/update-ui.ts";
import { Progress } from "../Activities/Progress.tsx";
import { formatTime } from "../../util/format-time.ts";

import "./index.css";

function MessengerActivityStatsTable({
  activity,
}: {
  activity: MessengerActivity;
}) {
  invariant(activity.type === MessengerActivityType.Generation);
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
}

function MessengerActivityCard({ messenger }: { messenger: Messenger }) {
  return (
    <div className="card messenger-activity-card">
      <MessengerActivityStatsTable activity={messenger.activity} />
      <Progress activity={messenger.activity} />
    </div>
  );
}

function MessengerOverview({ id }: { id: MessengerId }) {
  const messengers = useAtomValue($Messengers);
  const messenger = messengers[id];
  return (
    <section className="messenger-overview">
      <h2>{messenger.id.slice(10)}</h2>
      <MessengerActivityCard messenger={messenger} />
    </section>
  );
}

function SideNav() {
  const messengerIds = useAtomValue($MessengerIds);
  return (
    <nav className="side-nav">
      <a
        onClick={() =>
          setGameState(
            updateUi({
              route: Route.Activities,
            })
          )
        }
      >
        &lt; Activities
      </a>
      {messengerIds.map((id) => (
        <a>{id.slice(10)}</a>
      ))}
    </nav>
  );
}

export function RouteMessengers() {
  const ui = useAtomValue($Ui);
  invariant(ui.selectedMessengerId, "Should have selectedMessengerId(?)");
  return (
    <div className="route-messengers">
      <SideNav />
      <MessengerOverview id={ui.selectedMessengerId} />
    </div>
  );
}
