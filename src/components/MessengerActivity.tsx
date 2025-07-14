import { useAtomValue } from "jotai";

import { $Messenger } from "../state/index.ts";
import { isActivityTraveling, isActivityWorking } from "../state/messenger.ts";
import type { MessengerId } from "../types.ts";
import { intersperse } from "../util/intersperse.ts";

export function MessengerActivity({ id }: { id: MessengerId }) {
  const { activity } = useAtomValue($Messenger(id));

  if (isActivityTraveling(activity)) {
    return (
      <div>
        Traveling from {activity.from} to {activity.to}
      </div>
    );
  }

  if (isActivityWorking(activity)) {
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

  return <div>No current activity</div>;
}
