import "./app.css";

import { useAtomValue } from "jotai";

import { AnimatedNumberValue } from "./components/AnimatedNumberValue.tsx";
import { GameNotificationOverlay } from "./components/GameNotificationOverlay.tsx";
import { SidebarNav } from "./components/SidebarNav.tsx";
import { RouteAchievements } from "./routes/Achievements/index.tsx";
import { RouteHero } from "./routes/Hero/index.tsx";
import { RoutePlayer } from "./routes/Player/index.tsx";
import { RouteTown } from "./routes/Town/index.tsx";
import { $Gold, $Ui, $Spirit } from "./state/index.ts";
import { Route } from "./types.ts";

function SwitchGameRoute() {
  const ui = useAtomValue($Ui);
  switch (ui.route) {
    case Route.Hero:
      return <RouteHero />;
    case Route.Player:
      return <RoutePlayer />;
    case Route.Achievements:
      return <RouteAchievements />;
    case Route.Town:
      return <RouteTown />;
  }
}

function MoneyAndSpirit() {
  const gold = useAtomValue($Gold);
  const spirit = useAtomValue($Spirit);
  return (
    <p>
      $<AnimatedNumberValue number={gold} />
      {", "}
      <AnimatedNumberValue number={spirit} /> spirit
    </p>
  );
}

export function App() {
  return (
    <>
      <header>
        <div>
          <h1>The Game</h1>
          <MoneyAndSpirit />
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
