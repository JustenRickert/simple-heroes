import "./app.css";

import { useAtomValue } from "jotai";

import { AnimatedNumberValue } from "./components/AnimatedNumberValue.tsx";
import { GameNotificationOverlay } from "./components/GameNotificationOverlay.tsx";
import { RouteAchievements } from "./routes/Achievements/index.tsx";
import { RouteHero } from "./routes/Hero/index.tsx";
import { RoutePlayer } from "./routes/Player/index.tsx";
import { $Gold, $Ui } from "./state/index.ts";
import { Route } from "./types.ts";
import { SidebarNav } from "./components/SidebarNav.tsx";

function SwitchGameRoute() {
  const ui = useAtomValue($Ui);
  switch (ui.route) {
    case Route.Hero:
      return <RouteHero />;
    case Route.Player:
      return <RoutePlayer />;
    case Route.Achievements:
      return <RouteAchievements />;
  }
}

function Money() {
  const gold = useAtomValue($Gold);
  return (
    <p>
      <AnimatedNumberValue number={gold} />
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
