import { useAtomValue } from "jotai";

import { Progress } from "../../components/Progress.tsx";
import { $ActivityQueueCountMax } from "../../player/activity.ts";
import { setOrQueueActivity } from "../../player/reducers.ts";
import {
  $Activity,
  $PlayerActivityRanges,
  setGameState,
} from "../../state/index.ts";
import { formatMoney } from "../../util/format-money.ts";
import { formatTime } from "../../util/format-time.ts";

function ActivityButton() {
  const activity = useAtomValue($Activity);

  const activityQueueCountMax = useAtomValue($ActivityQueueCountMax);

  return (
    <button
      type="button"
      disabled={Boolean(
        activity && (activity.queued ?? 0) >= activityQueueCountMax
      )}
      onClick={() => setGameState(setOrQueueActivity())}
    >
      {activity ? (
        <>{activity.queued ? `Queue (${activity.queued})` : `Queue`}</>
      ) : (
        "Courier"
      )}
    </button>
  );
}

export function CardPlayerActivityTable() {
  const {
    money: [moneyMin, moneyMax],
    duration: [durationMin, durationMax],
  } = useAtomValue($PlayerActivityRanges);
  const activity = useAtomValue($Activity);
  return (
    <div className="card player-activity-table">
      <div className="player-messenger-stats">
        <table className="stats-table">
          <tbody>
            <tr>
              <th align="left">Time</th>
              <td align="right">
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
              <th align="left">Money</th>
              <td align="right">
                {activity ? (
                  <>${activity.money}</>
                ) : (
                  <>
                    {formatMoney(moneyMin)}–{formatMoney(moneyMax)}
                  </>
                )}
              </td>
            </tr>

            <tr>
              <th align="left">$/s</th>
              <td align="right">
                {activity ? (
                  <>
                    $
                    {((1e3 * activity.money) / activity.duration).toPrecision(
                      2
                    )}
                    /s
                  </>
                ) : (
                  <>
                    {((1e3 * moneyMin) / durationMax).toPrecision(2)}–
                    {((1e3 * moneyMax) / durationMin).toPrecision(2)}
                  </>
                )}
              </td>
            </tr>
          </tbody>
        </table>

        <ActivityButton />
      </div>

      <Progress activity={activity} />
    </div>
  );
}
