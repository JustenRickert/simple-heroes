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
      Courier{activity?.queued ? ` (${activity.queued})` : ""}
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
        <table>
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
          </tbody>
        </table>

        <ActivityButton />
      </div>

      <Progress activity={activity} />
    </div>
  );
}
