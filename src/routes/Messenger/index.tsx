import "./index.css";

import { useAtomValue } from "jotai";

import { $SelectedMessenger } from "../../state/index.ts";
import { CardMessengerActivity } from "./CardMessengerActivity.tsx";
import { CardMessengerChatWindow } from "./CardMessengerChatWindow.tsx";
import { CardMessengerDetailsTable } from "./CardMessengerDetailsTable.tsx";
import { CardMessengerEventsTable } from "./CardMessengerEventsTable.tsx";

export function RouteMessenger() {
  const messenger = useAtomValue($SelectedMessenger);
  return (
    <div className="route-messenger">
      <h2>Messenger {messenger.id.slice(10)}</h2>

      <h3>Details</h3>
      <CardMessengerDetailsTable />

      <h3>Activity</h3>
      <CardMessengerActivity />

      <h3>Events</h3>
      <CardMessengerEventsTable />

      <h3>Chat</h3>
      <CardMessengerChatWindow />
    </div>
  );
}
