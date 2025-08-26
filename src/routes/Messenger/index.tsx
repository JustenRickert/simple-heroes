import "./index.css";

import { useAtomValue } from "jotai";

import { Progress } from "../../components/Progress.tsx";
import { $SelectedMessenger } from "../../state/index.ts";
import { MessengerActivity, MessengerActivityType } from "../../types.ts";
import { formatTime } from "../../util/format-time.ts";
import { CardMessengerDetailsTable } from "./CardMessengerDetailsTable.tsx";
import { CardMessengerEventsTable } from "./CardMessengerEventsTable.tsx";
import { CardMessengerChatWindow } from "./CardMessengerChatWindow.tsx";

function ActivityTableSwitch({ activity }: { activity: MessengerActivity }) {
  switch (activity.type) {
    case MessengerActivityType.Work:
      return (
        <table className="stats-table">
          <tbody>
            <tr>
              <th>Work</th>
              <td />
            </tr>
            <tr>
              <th>Time</th>
              <td className="number">{formatTime(activity.duration)}</td>
            </tr>
            <tr>
              <th>Money</th>
              <td className="number">${activity.money}</td>
            </tr>
          </tbody>
        </table>
      );

    case MessengerActivityType.Event:
      return (
        <table className="stats-table">
          <tbody>
            <tr>
              <th>Event</th>
              <td>{activity.configId}</td>
            </tr>
            <tr>
              <th>Time</th>
              <td className="number">{formatTime(activity.duration)}</td>
            </tr>
            <tr>
              <th>Experience</th>
              <td className="number">{activity.experience}xp</td>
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

function CardMessengerQueuedEvents() {
  const messenger = useAtomValue($SelectedMessenger);
  const queuedIds =
    messenger.activity.type === MessengerActivityType.Event
      ? messenger.activity.queuedIds
      : [];
  if (!queuedIds.length) return null;
  // TODO make removeable?
  return (
    <div className="card messenger-queued-events">
      <h4>Queue</h4>
      {queuedIds.map((id, i) => (
        <p key={id + i}>{id}</p>
      ))}
    </div>
  );
}

export function RouteMessenger() {
  const messenger = useAtomValue($SelectedMessenger);
  return (
    <div className="route-messenger">
      <h2>Messenger {messenger.id.slice(10)}</h2>

      <h3>Details</h3>
      <CardMessengerDetailsTable />

      <h3>Activity</h3>
      <section className="messenger-activity-section">
        <CardMessengerActivityTable />
        <CardMessengerQueuedEvents />
      </section>

      <h3>Events</h3>
      <CardMessengerEventsTable />

      <h4>Chat</h4>
      <CardMessengerChatWindow />
    </div>
  );
}
