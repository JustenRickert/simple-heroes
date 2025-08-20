import "./app.css";

import { useAtomValue } from "jotai";
import { useEffect, useRef } from "react";
import { distinctUntilChanged, map, switchMap, tap } from "rxjs";

import { Progress } from "./components/Progress.tsx";
import { $NextMessengerCost } from "./messenger/cost.ts";
import { buyMessenger } from "./messenger/reducers/index.ts";
import { RouteMessengers } from "./routes/Messengers/index.tsx";
import { RoutePlayer } from "./routes/Player/index.tsx";
import {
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
    // case Route.Activities:
    //   return <RouteActivities />;
    case Route.Messengers:
      return <RouteMessengers />;
    case Route.Player:
      return <RoutePlayer />;
  }
}

function PlayerLink() {
  const activity = useAtomValue($Activity);
  return (
    <div className="link">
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

function MessengerLink({ id }: { id: MessengerId }) {
  const messenger = useAtomValue($Messenger(id));
  return (
    <div className="link">
      <a
        key={id}
        tabIndex={0}
        onClick={() =>
          setGameState(
            updateUi({
              route: Route.Messengers,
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
        <MessengerLink id={id} />
      ))}
      <button
        type="button"
        disabled={money < nextMessengerCost}
        onClick={() => setGameState(buyMessenger())}
      >
        Hire messenger
      </button>
    </>
  );

  return (
    <nav className="big-sidebar-nav">
      <h3>Links</h3>
      <PlayerLink />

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
        <SwitchGameRoute />
      </div>
    </>
  );
}
