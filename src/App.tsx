import { useAtomValue } from "jotai";

import { RouteActivities } from "./routes/Activities/index.tsx";
import { $Ui } from "./state/index.ts";
import { Route } from "./types.ts";
import { RouteMessengers } from "./routes/Messengers/index.tsx";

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
        </div>
      </header>

      <SwitchGameRoute />
    </>
  );
}
