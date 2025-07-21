import { useAtomValue } from "jotai";
import { Fragment, memo } from "react";

import {
  $ManifestsList,
  $Messenger,
  $MessengerIds,
  setGameState,
} from "../state/index.ts";
import { setSelectedMessengerId } from "../state/reducers/route.ts";
import { startMessengerManifestingActivity } from "../state/reducers/start-messenger-manifesting-activity.ts";
import type { Messenger as MessengerItem, MessengerId } from "../types.ts";
import { sample } from "../util/sample.ts";
import { MessengerActivity } from "./MessengerActivity.tsx";

const MessengerItem = memo(function ({ id }: { id: MessengerId }) {
  console.log("huh?");
  const messenger = useAtomValue($Messenger(id));
  const manifests = useAtomValue($ManifestsList);
  return (
    <div>
      <h4>
        {messenger.id} (level {messenger.level})
      </h4>
      <button onClick={() => setGameState(setSelectedMessengerId(id))}>
        view
      </button>
      <p>{messenger.location}</p>
    </div>
  );
});

export function MessengerList() {
  const messengerIds = useAtomValue($MessengerIds);
  console.log({ messengerIds });
  return (
    <>
      {messengerIds.map((id) => (
        <Fragment key={id}>
          <br />
          <MessengerItem id={id} />
        </Fragment>
      ))}
    </>
  );
}
