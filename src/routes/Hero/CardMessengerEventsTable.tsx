import { useAtomValue } from "jotai";

import {
  CONFIG_EVENT_LIST,
  ConfigHeroQuest,
} from "../../messenger/config-events.ts";
import { $MessengerEventDetails } from "../../messenger/make-messenger-state-event.ts";
import { $MessengerActivityQueueCountMax } from "../../messenger/messenger-event.ts";
import { startOrQueueMessengerActivityEvent } from "../../messenger/reducers/start-or-queue-messenger-activity-event.ts";
import { $Gold, $SelectedHero, setGameState } from "../../state/index.ts";
import { HeroTransientType } from "../../types.ts";

function formatPercentChance(n: number) {
  const percentage = Math.floor(100 * n);
  if (percentage === 0) return "<1%";
  return percentage + "%";
}

function MessengerEventRow({ config }: { config: ConfigHeroQuest }) {
  const money = useAtomValue($Gold);
  const messenger = useAtomValue($SelectedHero);

  const { winChance, deathChance, duration, experience } = useAtomValue(
    $MessengerEventDetails({
      messengerId: messenger.id,
      configId: config.id,
    })
  );

  const messengerActivityQueueCountMax = useAtomValue(
    $MessengerActivityQueueCountMax(messenger.id)
  );

  const queuedIds =
    messenger.transient.type === HeroTransientType.Battling
      ? messenger.transient.queuedIds
      : [];

  const expPerSec = [experience[0] / duration[1], experience[1] / duration[0]];

  return (
    <tr className="messenger-event-row">
      <th align="left">
        <h4>{config.id}</h4>
        <p className="subtitle">level {config.level}</p>
      </th>

      <td className="number" align="left">
        {formatPercentChance(winChance)}/{formatPercentChance(deathChance)}
      </td>

      <td className="number" align="left">
        {(duration[0] / 1e3).toFixed(0)}–{(duration[1] / 1e3).toFixed(0)}s
      </td>

      <td className="number" align="left">
        {experience[0]}–{experience[1]}exp
      </td>

      <td className="number" align="left">
        {messenger.battles[config.id].count}
      </td>

      <td className="action" align="left">
        <button
          type="button"
          disabled={
            config.cost > money ||
            messenger.transient.type === HeroTransientType.Work
              ? false
              : queuedIds.length >= messengerActivityQueueCountMax
          }
          onClick={() =>
            setGameState(
              startOrQueueMessengerActivityEvent(messenger.id, config)
            )
          }
        >
          {messenger.transient.type === HeroTransientType.Work
            ? "start"
            : "queue"}
        </button>
      </td>
    </tr>
  );
}

export function CardMessengerEventsTable() {
  const messenger = useAtomValue($SelectedHero);
  return (
    <div className="card messenger-events">
      <table>
        <thead>
          <tr>
            <th />
            <th align="left">Win%/Death%</th>
            <th align="left">Time</th>
            <th align="left">Exp</th>
            <th align="left">Times</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {CONFIG_EVENT_LIST.filter((config) => {
            if (!config.unlockedByWinning) return true;
            return config.unlockedByWinning.every(
              (id) => messenger.battles[id].wins > 0
            );
          }).map((config) => (
            <MessengerEventRow key={config.id} config={config} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
