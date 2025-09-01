import "./app.css";

import { useAtomValue } from "jotai";

import { AnimatedMoneyValue } from "./components/AnimatedMoneyValue.tsx";
import { GameNotificationOverlay } from "./components/GameNotificationOverlay.tsx";
import { RouteAchievements } from "./routes/Achievements/index.tsx";
import { RouteMessenger } from "./routes/Messenger/index.tsx";
import { RoutePlayer } from "./routes/Player/index.tsx";
import { $Money, $Ui } from "./state/index.ts";
import { Route } from "./types.ts";
import { SidebarNav } from "./components/SidebarNav.tsx";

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

function Money() {
  const money = useAtomValue($Money);
  return (
    <p>
      <AnimatedMoneyValue money={money} />
    </p>
  );
}

export function App() {
  return (
    <>
      <header>
        <div>
          <h1>The Game</h1>
          <Money />
        </div>
      </header>

      <div className="content">
        <SidebarNav />
        <div className="content-route">
          <SwitchGameRoute />
        </div>
      </div>

      <GameNotificationOverlay />
    </>
  );
}
