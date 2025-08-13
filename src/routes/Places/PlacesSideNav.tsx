import { useAtomValue } from "jotai";

import {
  $Place,
  $Ui,
  $UnlockedPlaceIdList,
  setGameState,
} from "../../state/index.ts";
import { updateUi } from "../../state/reducers/update-ui.ts";
import { PlaceId } from "../../types-old.ts";
import { styles } from "../../util/styles.ts";

function SideNavItem({ placeId }: { placeId: PlaceId }) {
  const ui = useAtomValue($Ui);
  const place = useAtomValue($Place(placeId));

  const handleClick = () =>
    setGameState(
      updateUi({
        selectedPlaceId: placeId,
      })
    );

  return (
    <a
      tabIndex={0}
      className={styles({
        selected: ui.selectedPlaceId === placeId,
      })}
      onClick={handleClick}
    >
      {place.id}
    </a>
  );
}

export function PlacesSideNav() {
  const placeIds = useAtomValue($UnlockedPlaceIdList);
  return (
    <nav className="side-nav">
      {placeIds.map((id) => (
        <SideNavItem key={id} placeId={id} />
      ))}
    </nav>
  );
}
