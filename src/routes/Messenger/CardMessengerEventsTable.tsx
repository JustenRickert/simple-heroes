import { useAtomValue } from "jotai";

import {
  CONFIG_MESSENGER_EVENT_LIST,
  ConfigMessengerEvent,
} from "../../messenger/config.ts";
import { $MessengerActivityQueueCountMax } from "../../messenger/messenger-activity-event.ts";
import { startOrQueueMessengerActivityEvent } from "../../messenger/start-or-queue-messenger-activity-event.ts";
import { $SelectedMessenger, setGameState } from "../../state/index.ts";
import { MessengerActivityType } from "../../types.ts";
import { $MessengerActivityEventDetails } from "../../messenger/make-messenger-activity-event.ts";
import { Tooltip } from "../../components/Tooltip.tsx";

function MessesngerEventItem({ config }: { config: ConfigMessengerEvent }) {
  const messenger = useAtomValue($SelectedMessenger);

  const { winChance, duration, experience } = useAtomValue(
    $MessengerActivityEventDetails({
      messengerId: messenger.id,
      configId: config.id,
    })
  );

  const messengerActivityQueueCountMax = useAtomValue(
    $MessengerActivityQueueCountMax(messenger.id)
  );

  const queuedIds =
    messenger.activity.type === MessengerActivityType.Event
      ? messenger.activity.queuedIds
      : [];

  const expPerSec = [experience[0] / duration[1], experience[1] / duration[0]];

  return (
    <li className="card">
      <h4>{config.id}</h4>

      <div className="messenger-event-li-content">
        <table>
          <tbody>
            <tr>
              <th align="left">Level</th>
              <td className="number" align="left">
                {config.level}
              </td>
            </tr>

            <tr>
              <th align="left">Win%</th>
              <td className="number" align="left">
                {(100 * winChance).toFixed(0)}%
              </td>
            </tr>

            <tr>
              <th align="left">Time</th>
              <td className="number" align="left">
                {(duration[0] / 1e3).toFixed(0)}–
                {(duration[1] / 1e3).toFixed(0)}s
              </td>
            </tr>

            <tr>
              <th align="left">Exp</th>
              <td className="number" align="left">
                {experience[0]}–{experience[1]}exp
                <Tooltip
                  text={`${(1e3 * expPerSec[0]).toFixed(1)}–${(1e3 * expPerSec[1]).toFixed(1)}exp/s`}
                />
              </td>
            </tr>
          </tbody>
        </table>

        <button
          type="button"
          disabled={
            messenger.activity.type === MessengerActivityType.Work
              ? false
              : queuedIds.length >= messengerActivityQueueCountMax
          }
          onClick={() =>
            setGameState(
              startOrQueueMessengerActivityEvent(messenger.id, config)
            )
          }
        >
          {messenger.activity.type === MessengerActivityType.Work
            ? "start"
            : "queue"}
        </button>
      </div>
    </li>
  );
}

export function CardMessengerEventsTable() {
  return (
    <div className="messenger-events">
      <ul>
        {CONFIG_MESSENGER_EVENT_LIST.map((config) => (
          <MessesngerEventItem key={config.id} config={config} />
        ))}
      </ul>
    </div>
  );
}
