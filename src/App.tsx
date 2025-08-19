import { useAtomValue } from "jotai";
import { useEffect, useRef } from "react";
import { distinctUntilChanged, map, switchMap, tap } from "rxjs";

import { RouteActivities } from "./routes/Activities/index.tsx";
import { RouteMessengers } from "./routes/Messengers/index.tsx";
import { $Ui, getGameState, getGameStateStream } from "./state/index.ts";
import { Route } from "./types.ts";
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
    case Route.Activities:
      return <RouteActivities />;
    case Route.Messengers:
      return <RouteMessengers />;
  }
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

      <SwitchGameRoute />
    </>
  );
}
