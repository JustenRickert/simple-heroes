import "./index.css";

import { useAtomValue } from "jotai";

import { $SelectedMessenger } from "../../state/index.ts";
import { MessengerStateType } from "../../types.ts";
import { CardMessengerActivity } from "./CardMessengerActivity.tsx";
import { CardMessengerChatWindow } from "./CardMessengerChatWindow.tsx";
import { CardMessengerDetailsTable } from "./CardMessengerDetailsTable.tsx";
import { CardMessengerEventsTable } from "./CardMessengerEventsTable.tsx";
import { CardMessengerEventsV2 } from "./CardMessengerEventsV2.tsx";

function MessengerSwitch() {
  const messenger = useAtomValue($SelectedMessenger);
  switch (messenger.state.type) {
    case MessengerStateType.Nothing:
      return (
        <>
          <p>Not doing nothing</p>
          <CardMessengerEventsV2 />
        </>
      );
    case MessengerStateType.Work:
    case MessengerStateType.Event:
      return (
        <>
          <h3>Details</h3>
          <CardMessengerDetailsTable />

          <h3>Activity</h3>
          <CardMessengerActivity />

          <h3>Events</h3>
          <CardMessengerEventsTable />

          <h3>Chat</h3>
          <CardMessengerChatWindow />
        </>
      );
    case MessengerStateType.Dead:
      return (
        <>
          Dead x_x
          <button type="button" onClick={() => console.log("TODO")}>
            Accept
          </button>
        </>
      );
  }
}

export function RouteMessenger() {
  const messenger = useAtomValue($SelectedMessenger);
  return (
    <div className="route-messenger">
      <h2>Messenger {messenger.id.slice(10)}</h2>

      <MessengerSwitch />
    </div>
  );
}
