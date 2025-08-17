import { useAtomValue } from "jotai";
import { $MessengerIds, $Ui, setGameState } from "../../state/index.ts";
import { updateUi } from "../../state/reducers/update-ui.ts";
import { Route } from "../../types.ts";
import { styles } from "../../util/styles.ts";

import "./index.css";
import { MessengerOverview } from "./MessengerOverview.tsx";

function SideNav() {
  const ui = useAtomValue($Ui);
  const messengerIds = useAtomValue($MessengerIds);
  return (
    <nav className="side-nav">
      <a
        onClick={() =>
          setGameState(
            updateUi({
              route: Route.Activities,
            })
          )
        }
      >
        &lt; Activities
      </a>
      {messengerIds.map((id) => (
        <a
          key={id}
          onClick={() =>
            setGameState(
              updateUi({
                selectedMessengerId: id,
              })
            )
          }
          className={styles({
            selected: ui.selectedMessengerId === id,
          })}
        >
          {id.slice(10)}
        </a>
      ))}
    </nav>
  );
}

export function RouteMessengers() {
  return (
    <div className="route-messengers">
      <h2>Messengers</h2>
      <div className="route-messengers-content">
        <SideNav />
        <MessengerOverview />
      </div>
    </div>
  );
}
