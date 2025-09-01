import { useEffect, useRef, useState } from "react";

import { useAtomValue } from "jotai";
import CHEVRON_RIGHT from "../../../assets/chevron-right.svg";
import {
  CONFIG_MESSENGER_EVENT_LIST,
  ConfigMessengerEvent,
} from "../../messenger/config-events.ts";
import { $MessengerEventDetails } from "../../messenger/make-messenger-state-event.ts";
import { $SelectedMessenger, setGameState } from "../../state/index.ts";
import { styles } from "../../util/styles.ts";
import { invariant } from "../../util/invariant.ts";

function EventRowCollapsibleContent({
  config,
  open,
}: {
  config: ConfigMessengerEvent;
  open: boolean;
}) {
  const messenger = useAtomValue($SelectedMessenger);
  const { duration, experience } = useAtomValue(
    $MessengerEventDetails({
      messengerId: messenger.id,
      configId: config.id,
    })
  );
  return (
    <div
      className={styles("collapsible-content", {
        open,
      })}
    >
      <p>TODO</p>
      <p>TODO</p>
      <p>TODO</p>
      <p>TODO</p>
      <p>TODO</p>
      <p>TODO</p>
      <p>TODO</p>
      <p>TODO</p>
    </div>
  );
}

function EventRowCollapsible({ config }: { config: ConfigMessengerEvent }) {
  const messenger = useAtomValue($SelectedMessenger);
  const [collapsed, setCollapsed] = useState(true);
  return (
    <>
      <tr className="overview" onClick={() => setCollapsed((t) => !t)}>
        <td
          className={styles("chevron", {
            flipped: collapsed,
          })}
        >
          <button type="button">
            <img src={CHEVRON_RIGHT} />
          </button>
        </td>

        <td>{config.level}</td>

        <th>{config.id}</th>

        <td className="action">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              // TODO (what now?)
              //   setGameState()
            }}
          >
            start
          </button>
        </td>
      </tr>

      <tr className="collapsible">
        <td>
          <EventRowCollapsibleContent config={config} open={!collapsed} />
        </td>
      </tr>
    </>
  );
}

export function CardMessengerEventsV2() {
  return (
    <table className="events-table">
      <tbody>
        {CONFIG_MESSENGER_EVENT_LIST.map((config) => (
          <EventRowCollapsible key={config.id} config={config} />
        ))}
      </tbody>
    </table>
  );
}
