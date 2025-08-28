import { useAtomValue } from "jotai";

import {
  CONFIG_MESSENGER_EVENT_LIST,
  ConfigMessengerEvent,
} from "../../messenger/config-events.ts";
import { $MessengerActivityQueueCountMax } from "../../messenger/messenger-activity-event.ts";
import { startOrQueueMessengerActivityEvent } from "../../messenger/reducers/start-or-queue-messenger-activity-event.ts";
import { $SelectedMessenger, setGameState } from "../../state/index.ts";
import { MessengerActivityType } from "../../types.ts";
import { $MessengerActivityEventDetails } from "../../messenger/make-messenger-activity-event.ts";

function formatWinChance(n: number) {
  const percentage = Math.floor(100 * n);
  if (percentage === 0) return "<1%";
  return percentage + "%";
}

function MessesngerEventRow({ config }: { config: ConfigMessengerEvent }) {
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
    <tr className="messenger-event-row">
      <th align="left">
        <h4>{config.id}</h4>
        <p className="subtitle">level {config.level}</p>
      </th>

      <td className="number" align="left">
        {formatWinChance(winChance)}
      </td>

      <td className="number" align="left">
        {(duration[0] / 1e3).toFixed(0)}–{(duration[1] / 1e3).toFixed(0)}s
      </td>

      <td className="number" align="left">
        {experience[0]}–{experience[1]}exp
      </td>

      <td className="number" align="left">
        {messenger.events[config.id].count}
      </td>

      <td className="action" align="left">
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
      </td>
    </tr>
  );
}

export function CardMessengerEventsTable() {
  const messenger = useAtomValue($SelectedMessenger);
  return (
    <div className="card messenger-events">
      <table>
        <thead>
          <tr>
            <th />
            <th align="left">Win%</th>
            <th align="left">Time</th>
            <th align="left">Exp</th>
            <th align="left">Times</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {CONFIG_MESSENGER_EVENT_LIST.filter((config) => {
            if (!config.unlockedByWinning) return true;
            return config.unlockedByWinning.every(
              (id) => messenger.events[id].wins > 0
            );
          }).map((config) => (
            <MessesngerEventRow key={config.id} config={config} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
