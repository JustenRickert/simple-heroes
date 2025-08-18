import { useAtomValue } from "jotai";

import {
  CONFIG_ACTIVITY_LIST_BY_PLACE_ID,
  PLACE_ID_LIST,
} from "../../places/config.ts";
import {
  $Places,
  $SelectedMessenger,
  $Ui,
  setGameState,
} from "../../state/index.ts";
import { startMessengerActivityPlace } from "../../state/reducers/messengers.ts";
import { updateUi } from "../../state/reducers/update-ui.ts";
import { formatTime } from "../../util/format-time.ts";
import { invariant } from "../../util/invariant.ts";
import { styles } from "../../util/styles.ts";
import { MessengerActivityType } from "../../types.ts";

function MessengerPanelRacesSideNav() {
  const ui = useAtomValue($Ui);
  const places = useAtomValue($Places);
  return (
    <nav className="side-nav">
      {PLACE_ID_LIST.filter((placeId) => places[placeId].unlocked).map(
        (placeId) => (
          <a
            key={placeId}
            onClick={() =>
              setGameState(
                updateUi({
                  selectedPlaceId: placeId,
                })
              )
            }
            className={styles({
              selected: placeId === ui.selectedPlaceId,
            })}
          >
            {placeId}
          </a>
        )
      )}
    </nav>
  );
}

function MessengerPanelPlacesSelectedPlace() {
  const messenger = useAtomValue($SelectedMessenger);
  const { selectedMessengerId, selectedPlaceId } = useAtomValue($Ui);
  invariant(selectedMessengerId);
  const disabled = messenger.activity.type === MessengerActivityType.Place;
  return (
    <div>
      <h4>{selectedPlaceId}</h4>
      <ul>
        {CONFIG_ACTIVITY_LIST_BY_PLACE_ID[selectedPlaceId].map((activity) => {
          const [durationMin, durationMax] = activity.duration;
          return (
            <li key={activity.name}>
              <button
                disabled={disabled}
                type="button"
                onClick={() =>
                  setGameState(
                    startMessengerActivityPlace(selectedMessengerId, activity)
                  )
                }
              >
                {activity.name})
              </button>
              <span>
                {formatTime(durationMin)}–{formatTime(durationMax)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function MessengerPanelPlaces() {
  return (
    <div className="messenger-panel-races">
      <MessengerPanelRacesSideNav />
      <MessengerPanelPlacesSelectedPlace />
    </div>
  );
}
