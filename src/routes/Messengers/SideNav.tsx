import { useAtomValue } from "jotai";

import {
  $Messenger,
  $MessengerIdList,
  setGameState,
} from "../../state/index.ts";
import { updateUi } from "../../state/reducers/update-ui.ts";
import { MessengerId } from "../../types.ts";

function SideNavItem({ messengerId }: { messengerId: MessengerId }) {
  const messenger = useAtomValue($Messenger(messengerId));

  const handleClick = () =>
    setGameState(
      updateUi({
        selectedMessengerId: messengerId,
      })
    );

  return (
    <li>
      <button type="button" onClick={handleClick}>
        {messenger.id.slice(10)}
      </button>
    </li>
  );
}

export function SideNav() {
  const messengerIds = useAtomValue($MessengerIdList);
  return (
    <nav>
      <ul>
        {messengerIds.map((id) => (
          <SideNavItem key={id} messengerId={id} />
        ))}
      </ul>
    </nav>
  );
}
