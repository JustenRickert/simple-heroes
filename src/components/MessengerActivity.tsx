import { useAtomValue } from "jotai";
import { Fragment } from "react";

import { $Messenger } from "../state/index.ts";
import { isManifesting, isTraveling } from "../state/messenger.ts";
import type { MessengerId } from "../types.ts";
import { intersperse } from "../util/intersperse.ts";

export function MessengerActivity({ id }: { id: MessengerId }) {
  const { activity } = useAtomValue($Messenger(id));

  if (isManifesting(activity)) {
    return <div>Doing {activity.reference.manifestId}</div>;
  }

  if (isTraveling(activity)) {
    return (
      <div>
        Traveling to {activity.from} {activity.to}
      </div>
    );
  }

  // if (isActivityTraveling(activity)) {
  //   return (
  //     <div>
  //       Traveling from {activity.from} to {activity.to}
  //     </div>
  //   );
  // }

  // if (isActivityWorking(activity)) {
  //   return (
  //     <div>
  //       Working route{" "}
  //       {intersperse(
  //         activity.checkpoints.map((checkpoint, index) =>
  //           index === activity!.lastCheckpointIndex ? (
  //             <b>{checkpoint}</b>
  //           ) : (
  //             checkpoint
  //           )
  //         ),
  //         <> </>
  //       ).map((value, i) => (
  //         <Fragment key={i}>{value}</Fragment>
  //       ))}
  //       <br />
  //       <progress
  //         max={activity.checkpoints.length}
  //         value={activity.lastCheckpointIndex}
  //       />
  //     </div>
  //   );
  // }

  return <div>No current activity</div>;
}
