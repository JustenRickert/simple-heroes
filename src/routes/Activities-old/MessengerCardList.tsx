import { useAtomValue } from "jotai";

import { Timer } from "../../components/Timer.tsx";
import {
  $GameState,
  $Messenger,
  $MessengerIds,
  setGameState,
} from "../../state/index.ts";
import { buyMessenger } from "../../messenger/reducers/index.ts";
import { MessengerId, Route } from "../../types.ts";
import { Progress } from "../../components/Progress.tsx";
import { updateUi } from "../../state/reducers/update-ui.ts";
import { messengerNextCost } from "../../messenger/next-cost.ts";

function MessengerItem({ id }: { id: MessengerId }) {
  const messenger = useAtomValue($Messenger(id));
  const since = Date.now() - messenger.activity.startTime;
  return (
    <>
      <div className="messenger-list-item">
        <h3>{id.slice(10)}</h3>
        <p>
          <Timer duration={messenger.activity.duration - since} />
        </p>
      </div>

      <Progress activity={messenger.activity} />
    </>
  );
}

export function MessengerCardList() {
  const messengerIds = useAtomValue($MessengerIds);
  const state = useAtomValue($GameState);
  const cost = messengerNextCost(state);
  return (
    <section className="messenger-card-list-wrapper">
      <h3>Messengers</h3>

      <ul className="messenger-card-list">
        {messengerIds.map((id) => (
          <li
            className="card selectable"
            key={id}
            onClick={() =>
              setGameState(
                updateUi({
                  route: Route.Messengers,
                  selectedMessengerId: id,
                })
              )
            }
          >
            <MessengerItem id={id} />
          </li>
        ))}

        <li>
          <button
            disabled={cost > state.money}
            type="button"
            onClick={() => setGameState(buyMessenger())}
          >
            Buy another
          </button>{" "}
          ${cost}
        </li>
      </ul>
    </section>
  );
}
