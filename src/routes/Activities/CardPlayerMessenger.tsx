import { useAtomValue } from "jotai";

import { Progress } from "../../components/Progress.tsx";
import {
  $Activity,
  $PlayerActivityDurationRange,
  $PlayerActivityMoneyRange,
  setGameState,
} from "../../state/index.ts";
import { setActivity } from "../../state/reducers/player-messenger.ts";
import { formatTime } from "../../util/format-time.ts";

function Button() {
  const activity = useAtomValue($Activity);

  return (
    <button
      style={{
        marginTop: "0.25em",
      }}
      type="button"
      disabled={Boolean(activity)}
      onClick={() => setGameState(setActivity())}
    >
      Courier
    </button>
  );
}

function PlayerMessengerStatsTable() {
  const [minDuration, maxDuration] = useAtomValue($PlayerActivityDurationRange);
  const [minMoney, maxMoney] = useAtomValue($PlayerActivityMoneyRange);
  const activity = useAtomValue($Activity);
  return (
    <table className="stats-table">
      <tbody>
        <tr>
          <th>Time</th>
          <td>
            {activity ? (
              <>{formatTime(activity.duration)}</>
            ) : (
              <>
                {formatTime(minDuration)}–{formatTime(maxDuration)}
              </>
            )}
          </td>
        </tr>
        <tr>
          <th>Money</th>
          <td>
            {activity ? (
              <>${activity.money}</>
            ) : (
              <>
                ${minMoney}–${maxMoney}
              </>
            )}
          </td>
        </tr>
      </tbody>
    </table>
  );
}

function ActivityProgress() {
  const activity = useAtomValue($Activity);
  return <Progress activity={activity} />;
}

export function CardPlayerMessenger() {
  return (
    <div className="card player-messenger">
      <div className="player-messenger-content">
        <h3>Player</h3>

        <div className="player-messenger-stats">
          <PlayerMessengerStatsTable />

          <Button />
        </div>
      </div>

      <ActivityProgress />
    </div>
  );
}
