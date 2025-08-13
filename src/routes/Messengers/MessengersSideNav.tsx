import { useAtomValue } from "jotai";

import {
  $Messenger,
  $MessengerIdList,
  $Ui,
  setGameState,
} from "../../state/index.ts";
import { updateUi } from "../../state/reducers/update-ui.ts";
import { MessengerId } from "../../types-old.ts";
import { styles } from "../../util/styles.ts";

function SideNavItem({ messengerId }: { messengerId: MessengerId }) {
  const ui = useAtomValue($Ui);
  const messenger = useAtomValue($Messenger(messengerId));

  const handleClick = () =>
    setGameState(
      updateUi({
        selectedMessengerId: messengerId,
      })
    );

  return (
    <a
      tabIndex={0}
      className={styles({
        selected: ui.selectedMessengerId === messengerId,
      })}
      onClick={handleClick}
    >
      {messenger.id.slice(10)}
    </a>
  );
}

export function MessengersSideNav() {
  const messengerIds = useAtomValue($MessengerIdList);
  return (
    <nav className="side-nav">
      {messengerIds.map((id) => (
        <SideNavItem key={id} messengerId={id} />
      ))}
    </nav>
  );
}
