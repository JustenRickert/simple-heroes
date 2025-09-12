import { useAtomValue } from "jotai";

import { Progress } from "../../components/Progress.tsx";
import { $SelectedHero, setGameState } from "../../state/index.ts";
import { HeroTransient, HeroTransientType } from "../../types.ts";
import { formatTime } from "../../util/format-time.ts";
import { removeQueuedEvent } from "../../messenger/reducers/remove-queued-event.ts";
import { $MessengerActivityQueueCountMax } from "../../messenger/messenger-event.ts";

export function ActivitySwitch({ activity }: { activity: HeroTransient }) {
  switch (activity.type) {
    case HeroTransientType.Work:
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

    case HeroTransientType.Battling:
      return (
        <div className="messenger-activity-event">
          <div className="current">
            <h4>{activity.configId}</h4>
            <p>
              {formatTime(activity.duration)} {activity.experience}exp
            </p>
          </div>

          <QueuedEvents />
        </div>
      );
  }
}

function QueuedEvents() {
  const messenger = useAtomValue($SelectedHero);
  const queuedIds =
    messenger.transient.type === HeroTransientType.Battling
      ? messenger.transient.queuedIds
      : [];
  const queueCountMax = useAtomValue(
    $MessengerActivityQueueCountMax(messenger.id)
  );
  if (!queuedIds.length) return null;
  return (
    <div className="messenger-queued-events">
      <h4>
        Queue{" "}
        <span>
          ({queuedIds.length}/{queueCountMax})
        </span>
      </h4>
      <ul>
        {queuedIds.map((id, i) => (
          <li
            key={id + i}
            onClick={() => setGameState(removeQueuedEvent(messenger.id, i))}
          >
            <p>{id}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CardMessengerActivity() {
  const messenger = useAtomValue($SelectedHero);
  return (
    <div className="card messenger-activity">
      <ActivitySwitch activity={messenger.transient} />
      <Progress
        state={
          messenger.transient.type !== HeroTransientType.Dead
            ? messenger.transient
            : null
        }
      />
    </div>
  );
}
