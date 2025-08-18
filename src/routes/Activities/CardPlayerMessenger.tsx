import { useAtomValue } from "jotai";
import { useEffect, useRef } from "react";
import { distinctUntilChanged, map, switchMap, tap } from "rxjs";

import {
  $Activity,
  $PlayerActivityDurationRange,
  $PlayerActivityMoneyRange,
  getGameState,
  getGameStateStream,
  setGameState,
} from "../../state/index.ts";
import { setActivity } from "../../state/reducers/player-messenger.ts";
import { formatTime } from "../../util/format-time.ts";
import { invariant } from "../../util/invariant.ts";
import { tween } from "../../util/tween.ts";
import { Progress } from "../../components/Progress.tsx";

const startingMoney = getGameState().money;

function AnimatedMoneyValue() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const DURATION = 250;
    const span = ref.current;
    invariant(span);
    const sub = getGameStateStream()
      .pipe(
        map((state) => state.money),
        distinctUntilChanged(),
        switchMap((money) => {
          const startingMoney = Number(span.innerHTML);
          return tween(startingMoney, money, DURATION).pipe(
            map(Math.round),
            tap((money) => {
              span.innerHTML = String(money);
            })
          );
        })
      )
      .subscribe();
    return () => {
      sub.unsubscribe();
    };
  }, []);
  return (
    <>
      $<span ref={ref}>{startingMoney}</span>
    </>
  );
}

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
          <p>
            <AnimatedMoneyValue />
          </p>

          <PlayerMessengerStatsTable />

          <Button />
        </div>
      </div>

      <ActivityProgress />
    </div>
  );
}
