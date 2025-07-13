import { useAtomValue } from "jotai";
import { GameStats } from "./components/GameStats.tsx";
import { MessengerList } from "./components/MessengerList.tsx";
import { $Ui, setGameState } from "./state/index.ts";
import { Page } from "./types.ts";
import { CheckpointList } from "./components/CheckpointList.tsx";
import { StatsPage } from "./components/StatsPage.tsx";

function setPageRoute(page: Page) {
  setGameState((state) => {
    return {
      ...state,
      ui: {
        page,
      },
    };
  });
}

export function Route() {
  const ui = useAtomValue($Ui);

  let route;
  switch (ui.page) {
    case Page.Messengers:
      route = <MessengerList />;
      break;

    case Page.Checkpoints:
      route = <CheckpointList />;
      break;

    case Page.Stats:
      route = <StatsPage />;
      break;

    default:
      throw new Error();
  }
  return (
    <div>
      <nav>
        {[
          { page: Page.Messengers },
          { page: Page.Checkpoints },
          { page: Page.Stats },
        ].map(({ page }) => (
          <button onClick={() => setPageRoute(page)}>{page}</button>
        ))}
      </nav>
      {route}
    </div>
  );
}

export function App() {
  return (
    <div>
      <GameStats />
      <Route />
    </div>
  );
}
