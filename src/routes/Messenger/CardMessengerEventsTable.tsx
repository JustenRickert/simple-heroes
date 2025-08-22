import { useAtomValue } from "jotai";

import {
  CONFIG_MESSENGER_EVENT_LIST,
  ConfigMessengerEvent,
} from "../../messenger/config.ts";
import {
  $MessengerActivityQueueCountMax,
  startOrQueueMessengerActivityEvent,
} from "../../messenger/messenger-activity-event.ts";
import { $SelectedMessenger, setGameState } from "../../state/index.ts";
import { MessengerActivityType } from "../../types.ts";
import { $MessengerActivityEventDetails } from "../../messenger/make-messenger-activity-event.ts";

function EventTableRow({ config }: { config: ConfigMessengerEvent }) {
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
    <tr key={config.id}>
      <td>
        <span className="text">{config.id}</span>
      </td>

      <td className="number" align="right">
        {config.level}
      </td>

      <td className="number" align="right">
        {(100 * winChance).toFixed(0)}%
      </td>

      <td className="number" align="right">
        {experience[0]}–{experience[1]}xp
      </td>

      <td className="number" align="right">
        {(duration[0] / 1e3).toFixed(0)}–{(duration[1] / 1e3).toFixed(0)}s
      </td>

      <td className="number" align="right">
        {(1e3 * expPerSec[0]).toFixed(1)}–{(1e3 * expPerSec[1]).toFixed(1)}
      </td>

      <td>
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
  return (
    <div className="card messenger-activities">
      <table>
        <thead>
          <tr>
            <th />

            <th align="right">Level</th>

            <th align="right">Win%</th>

            <th align="right">Experience</th>

            <th align="right">Duration</th>

            <th align="right">Exp/s</th>

            <th />
          </tr>
        </thead>

        <tbody>
          {CONFIG_MESSENGER_EVENT_LIST.map((config) => (
            <EventTableRow key={config.id} config={config} />
          ))}
        </tbody>
      </table>
      <ul></ul>
    </div>
  );
}
