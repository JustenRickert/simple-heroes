import { useAtomValue } from "jotai";
import { Fragment } from "preact";
import { memo } from "preact/compat";

import {
  $AllManifestsList,
  $Messenger,
  $MessengerIds,
  setGameState,
} from "../state/index.ts";
import {
  isTravellingActivity,
  isWorkingActivity,
  makeMessengerTravellingActivity,
  makeMessengerWorkingActivity,
} from "../state/messenger.ts";
import type { Manifest, Messenger, MessengerId } from "../types.ts";
import { intersperse } from "../util/intersperse.ts";
import { invariant } from "../util/invariant.ts";
import { sample } from "../util/sample.ts";
import { updateId } from "../util/update-id.ts";

function giveTask(id: MessengerId, manifest: Manifest) {
  setGameState((state) => {
    const messenger = state.messengers.find((m) => m.id === id);
    invariant(messenger);
    if (manifest.checkpoints[0] === messenger.location)
      return {
        ...state,
        messengers: updateId(
          id,
          (m) => ({ ...m, activity: makeMessengerWorkingActivity(manifest) }),
          state.messengers
        ),
      };
    return {
      ...state,
      messengers: updateId(
        id,
        (m) => ({
          ...m,
          activity: makeMessengerTravellingActivity({
            from: messenger.location,
            to: manifest.checkpoints[0],
            manifest,
          }),
        }),
        state.messengers
      ),
    };
  });
}

function MessengerActivity({ id }: { id: MessengerId }) {
  const { activity } = useAtomValue($Messenger(id));

  if (isTravellingActivity(activity)) {
    return (
      <div>
        Traveling from {activity.from} to {activity.to}
      </div>
    );
  }

  if (isWorkingActivity(activity)) {
    return (
      <div>
        Working route{" "}
        {intersperse(
          activity.checkpoints.map((checkpoint, index) =>
            index === activity!.lastCheckpointIndex ? (
              <b>{checkpoint}</b>
            ) : (
              checkpoint
            )
          ),
          <> </>
        )}
        <br />
        <progress
          max={activity.checkpoints.length}
          value={activity.lastCheckpointIndex}
        />
      </div>
    );
  }

  return null;
}

const Messenger = memo(function ({ id }: { id: MessengerId }) {
  const messenger = useAtomValue($Messenger(id));
  const manifests = useAtomValue($AllManifestsList);
  return (
    <div>
      <h4>{messenger.id}</h4>
      <p>{messenger.location}</p>
      {!messenger.activity && (
        <button
          disabled={!manifests.length}
          onClick={() => giveTask(id, sample(manifests))}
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
