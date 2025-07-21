import { useAtomValue } from "jotai";

import { CheckpointList } from "./components/CheckpointList.tsx";
import { GameStats } from "./components/GameStats.tsx";
import { CheckpointGraph } from "./components/GraphRoute.tsx";
import { MessengersRoute } from "./components/MessengersRoute.tsx";
import { Notifications } from "./components/Notifications/index.tsx";
import { StatsPage } from "./components/StatsPage.tsx";
import { $Ui, setGameState } from "./state/index.ts";
import { setPageRoute } from "./state/reducers/route.ts";
import { Page } from "./types.ts";

export function Route() {
  const ui = useAtomValue($Ui);

  let route;
  switch (ui.page) {
    case Page.Messengers:
      route = <MessengersRoute />;
      break;

    case Page.Checkpoints:
      route = <CheckpointList />;
      break;

    case Page.Stats:
      route = <StatsPage />;
      break;

    case Page.Map:
      route = <CheckpointGraph />;
      break;

    default:
      throw new Error();
  }
  return (
    <div style={{ flex: 1 }}>
      <nav>
        {[
          { page: Page.Messengers },
          { page: Page.Checkpoints },
          { page: Page.Stats },
          { page: Page.Map },
        ].map(({ page }) => (
          <button
            type="button"
            key={page}
            onClick={() => setGameState(setPageRoute(page))}
          >
            {page}
          </button>
        ))}
      </nav>
      {route}
    </div>
  );
}

export function App() {
  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexFlow: "column",
      }}
    >
      <Notifications />
      <GameStats />
      <Route />
    </div>
  );
}
