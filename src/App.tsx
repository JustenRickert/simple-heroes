import "./app.css";

import { useAtomValue } from "jotai";
import { useEffect, useRef } from "react";
import { distinctUntilChanged, map, switchMap, tap } from "rxjs";

import { Progress } from "./components/Progress.tsx";
import { $NextMessengerCost } from "./messenger/next-cost.ts";
import { buyMessenger } from "./messenger/reducers/index.ts";
import { RouteAchievements } from "./routes/Achievements/index.tsx";
import { RouteMessenger } from "./routes/Messenger/index.tsx";
import { RoutePlayer } from "./routes/Player/index.tsx";
import {
  $Achievements,
  $Activity,
  $Messenger,
  $MessengerIds,
  $Money,
  $Stats,
  $Ui,
  getGameState,
  getGameStateStream,
  setGameState,
} from "./state/index.ts";
import { updateUi } from "./state/reducers/update-ui.ts";
import { MessengerId, Route } from "./types.ts";
import { invariant } from "./util/invariant.ts";
import { tween } from "./util/tween.ts";
import { styles } from "./util/styles.ts";
import { CONFIG_ACHIEVEMENT_LIST } from "./achievements/config.ts";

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

function SwitchGameRoute() {
  const ui = useAtomValue($Ui);
  switch (ui.route) {
    case Route.Messenger:
      return <RouteMessenger />;
    case Route.Player:
      return <RoutePlayer />;
    case Route.Achievements:
      return <RouteAchievements />;
  }
}

function PlayerLink() {
  const activity = useAtomValue($Activity);
  const ui = useAtomValue($Ui);
  return (
    <div
      className={styles("link", {
        selected: ui.route === Route.Player,
      })}
    >
      <a
        tabIndex={0}
        onClick={() =>
          setGameState(
            updateUi({
              route: Route.Player,
            })
          )
        }
      >
        Player
      </a>
      <Progress activity={activity} />
    </div>
  );
}

function AchievementsLink() {
  const ui = useAtomValue($Ui);
  const achievements = useAtomValue($Achievements);
  if (!CONFIG_ACHIEVEMENT_LIST.some((config) => achievements[config.id]))
    return null;
  return (
    <div
      className={styles("link", {
        selected: ui.route === Route.Achievements,
      })}
    >
      <a
        tabIndex={0}
        onClick={() =>
          setGameState(
            updateUi({
              route: Route.Achievements,
            })
          )
        }
      >
        Achievements
      </a>
    </div>
  );
}

function MessengerLink({ id }: { id: MessengerId }) {
  const messenger = useAtomValue($Messenger(id));
  const ui = useAtomValue($Ui);
  invariant(ui.selectedMessengerId);
  return (
    <div
      className={styles("link", {
        selected: ui.route === Route.Messenger && ui.selectedMessengerId === id,
      })}
    >
      <a
        key={id}
        tabIndex={0}
        onClick={() =>
          setGameState(
            updateUi({
              route: Route.Messenger,
              selectedMessengerId: id,
            })
          )
        }
      >
        {id.slice(10)}
      </a>
      <Progress activity={messenger.activity} />
    </div>
  );
}

function BigSidebarNav() {
  const messengerIds = useAtomValue($MessengerIds);
  const nextMessengerCost = useAtomValue($NextMessengerCost);
  const money = useAtomValue($Money);
  const stats = useAtomValue($Stats);

  const messengerLinks = (
    <>
      <h4>Messengers</h4>
      {messengerIds.map((id) => (
        <MessengerLink id={id} key={id} />
      ))}
      <button
        type="button"
        disabled={money < nextMessengerCost}
        onClick={() => setGameState(buyMessenger())}
      >
        Hire messenger (${nextMessengerCost})
      </button>
    </>
  );

  return (
    <nav className="big-sidebar-nav">
      <h3>Links</h3>
      <PlayerLink />
      <AchievementsLink />

      {(messengerIds.length > 0 ||
        stats.money_alltime > (1 / 5) * nextMessengerCost) &&
        messengerLinks}
    </nav>
  );
}

export function App() {
  return (
    <>
      <header>
        <div>
          <h1>The Game</h1>
          <p>
            <AnimatedMoneyValue />
          </p>
        </div>
      </header>

      <div className="content">
        <BigSidebarNav />
        <div className="content-route">
          <SwitchGameRoute />
        </div>
      </div>
    </>
  );
}
