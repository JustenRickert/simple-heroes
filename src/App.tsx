import { useAtomValue } from "jotai";

import { MessengersRoute } from "./routes/Messengers/index.tsx";
import { PlacesRoute } from "./routes/PlacesRoute.tsx";
import { $Ui } from "./state/index.ts";
import { RouteId } from "./types.ts";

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
      <Route />
    </div>
  );
}
