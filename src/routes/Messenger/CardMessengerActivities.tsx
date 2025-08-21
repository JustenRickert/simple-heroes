import { useAtomValue } from "jotai";
import { CONFIG_MESSENGER_ACTIVITY_LIST } from "../../messenger/config.ts";
import { startMessengerActivityEvent } from "../../messenger/reducers/index.ts";
import { $SelectedMessenger, setGameState } from "../../state/index.ts";
import { MessengerActivityType } from "../../types.ts";

export function MessengerActivities() {
  const messenger = useAtomValue($SelectedMessenger);
  return (
    <div className="card messenger-activities">
      <ul>
        {CONFIG_MESSENGER_ACTIVITY_LIST.map((config) => (
          <li key={config.id}>
            <h4>{config.id}</h4>
            <button
              type="button"
              disabled={messenger.activity.type === MessengerActivityType.Event}
              onClick={() =>
                setGameState(startMessengerActivityEvent(messenger.id, config))
              }
            >
              start
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
