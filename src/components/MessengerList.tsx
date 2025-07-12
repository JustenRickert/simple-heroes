import { useAtomValue } from "jotai";
import { Fragment } from "preact";
import { memo } from "preact/compat";

import { $Messenger, $MessengerIds, setGameState } from "../state/index.ts";
import { makeMessengerTask } from "../state/messenger.ts";
import type { Messenger, MessengerId } from "../types.ts";
import { intersperse } from "../util/intersperse.ts";
import { updateId } from "../util/update-id.ts";

function giveTask(id: MessengerId) {
  setGameState((state) => ({
    ...state,
    messengers: updateId(
      id,
      (m) => ({ ...m, task: makeMessengerTask() }),
      state.messengers
    ),
  }));
}

const Messenger = memo(function ({ id }: { id: MessengerId }) {
  const messenger = useAtomValue($Messenger(id));
  console.log("update messenger %s", id);
  return (
    <div>
      <h4>{messenger.id}</h4>
      <button disabled={Boolean(messenger.task)} onClick={() => giveTask(id)}>
        Send
      </button>
      {messenger.task && (
        <div>
          Task{" "}
          {intersperse(
            messenger.task.checkpoints.map((checkpoint, index) =>
              index === messenger.task!.lastCheckpointIndex ? (
                <b>{checkpoint}</b>
              ) : (
                checkpoint
              )
            ),
            <> </>
          )}
          <br />
          <progress
            max={messenger.task.checkpoints.length}
            value={messenger.task.lastCheckpointIndex}
          />
        </div>
      )}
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
