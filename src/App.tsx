import { useAtomValue } from "jotai";

import { MessengersRoute } from "./routes/Messengers/index.tsx";
import { PlacesRoute } from "./routes/Places/index.tsx";
import { $Ui, setGameState } from "./state/index.ts";
import { RouteId } from "./types.ts";
import { updateUi } from "./state/reducers/update-ui.ts";
import { styles } from "./util/styles.ts";

function RouteNav() {
  const ui = useAtomValue($Ui);
  const routes = [RouteId.Messengers, RouteId.Places];
  return (
    <nav className="route-nav">
      {routes.map((routeId) => (
        <a
          tabIndex={0}
          className={styles({
            selected: ui.routeId === routeId,
          })}
          key={routeId}
          onClick={() =>
            setGameState(
              updateUi({
                routeId,
              })
            )
          }
        >
          {routeId}
        </a>
      ))}
    </nav>
  );
}

function Route() {
  const ui = useAtomValue($Ui);
  switch (ui.routeId) {
    case RouteId.Messengers:
      return <MessengersRoute />;
    case RouteId.Places:
      return <PlacesRoute />;
  }
}

export function App() {
  return (
    <div>
      <header>
        <h1>The Game</h1>
        <RouteNav />
      </header>

      <div className="route">
        <Route />
      </div>
    </div>
  );
}
