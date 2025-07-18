import { useAtomValue } from "jotai";
import { Fragment, memo } from "react";

import {
  $AllManifestsList,
  $Messenger,
  $MessengerIds,
  setGameState,
} from "../state/index.ts";
import { startMessengerManifestingActivity } from "../state/reducers/messenger-activity.ts";
import { setSelectedMessengerId } from "../state/reducers/route.ts";
import type { Messenger, MessengerId } from "../types.ts";
import { sample } from "../util/sample.ts";
import { MessengerActivity } from "./MessengerActivity.tsx";

const Messenger = memo(function ({ id }: { id: MessengerId }) {
  const messenger = useAtomValue($Messenger(id));
  const manifests = useAtomValue($AllManifestsList);
  return (
    <div>
      <h4>
        {messenger.id} (level {messenger.level})
      </h4>
      <button onClick={() => setGameState(setSelectedMessengerId(id))}>
        view
      </button>
      <p>{messenger.location}</p>
      {!messenger.activity && (
        <button
          disabled={!manifests.length}
          onClick={() =>
            setGameState(
              startMessengerManifestingActivity(id, sample(manifests))
            )
          }
        >
          Send
        </button>
      )}
      <MessengerActivity id={id} />
    </div>
  );
});

export function MessengerList() {
  const messengerIds = useAtomValue($MessengerIds);
  return (
    <>
      {messengerIds.map((id) => (
        <Fragment key={id}>
          <br />
          <Messenger id={id} />
        </Fragment>
      ))}
    </>
  );
}
