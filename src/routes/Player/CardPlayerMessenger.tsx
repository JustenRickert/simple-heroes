import { useAtomValue } from "jotai";

import { Progress } from "../../components/Progress.tsx";
import { setActivity } from "../../player/reducers.ts";
import {
  $Activity,
  $PlayerActivityRanges,
  setGameState,
} from "../../state/index.ts";
import { formatTime } from "../../util/format-time.ts";
import { formatMoney } from "../../util/format-money.ts";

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
  const {
    money: [moneyMin, moneyMax],
    duration: [durationMin, durationMax],
  } = useAtomValue($PlayerActivityRanges);
  const activity = useAtomValue($Activity);
  return (
    <div className="player-messenger-stats">
      <table className="stats-table">
        <tbody>
          <tr>
            <th>Time</th>
            <td>
              {activity ? (
                <>{formatTime(activity.duration)}</>
              ) : (
                <>
                  {formatTime(durationMin)}–{formatTime(durationMax)}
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
                  {formatMoney(moneyMin)}–{formatMoney(moneyMax)}
                </>
              )}
            </td>
          </tr>
        </tbody>
      </table>
      <Button />
    </div>
  );
}

function ActivityProgress() {
  const activity = useAtomValue($Activity);
  return <Progress activity={activity} />;
}

export function CardPlayerMessenger() {
  return (
    <div className="card card-player-messenger">
      <PlayerMessengerStatsTable />
      <ActivityProgress />
    </div>
  );
}
