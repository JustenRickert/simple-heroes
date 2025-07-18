import { useAtomValue } from "jotai";
import { memo, useEffect, useState } from "react";

import { levelUpPointCost } from "../state/checkpoint.ts";
import {
  $Checkpoint,
  $CheckpointList,
  $MessengersFree,
  $Points,
  setGameState,
} from "../state/index.ts";
import { levelUpCheckpoint } from "../state/reducers/checkpoint-leveling.ts";
import { startMessengerManifestingActivity } from "../state/reducers/messenger-activity.ts";
import type { CheckpointId } from "../types.ts";

function Timer({ duration }: { duration: number }) {
  const [remaining, setRemaining] = useState(duration);
  useEffect(() => {
    let last = Date.now();
    const handle = setInterval(() => {
      const now = Date.now();
      const since = now - last;
      setRemaining((remaining) => remaining - since);
      last = now;
    }, 1e3);
    return () => {
      clearInterval(handle);
    };
  }, []);
  return (remaining / 1e3).toFixed(0) + "s";
}

export const CheckpointItem = memo(function ({ id }: { id: CheckpointId }) {
  const points = useAtomValue($Points);
  const checkpoint = useAtomValue($Checkpoint(id));
  const messengers = useAtomValue($MessengersFree);
  const cost = levelUpPointCost(checkpoint);
  return (
    <>
      {checkpoint.culture} culture
      <ul>
        {checkpoint.manifests
          .filter((checkpoint) => checkpoint.unlocked)
          .map((manifest) => {
            const duration =
              manifest.ephemeral &&
              manifest.ephemeral.duration +
                manifest.ephemeral.startTime -
                Date.now();
            return (
              <li key={manifest.id}>
                <h4>{manifest.id}</h4>
                {manifest.ephemeral &&
                  duration &&
                  (manifest.ephemeral.state === "active" ? (
                    <>
                      Active for{" "}
                      <Timer duration={manifest.ephemeral.duration} />
                    </>
                  ) : (
                    <>
                      Inactive for <Timer duration={duration} />
                    </>
                  ))}
                {messengers.map((messenger) => (
                  <button
                    type="button"
                    onClick={() =>
                      setGameState(
                        startMessengerManifestingActivity(
                          messenger.id,
                          manifest
                        )
                      )
                    }
                  >
                    send {messenger.id.slice(10)}
                  </button>
                ))}
              </li>
            );
          })}
      </ul>
      <button
        type="button"
        disabled={points < cost}
        onClick={() => setGameState(levelUpCheckpoint(checkpoint.id))}
      >
        level up
      </button>{" "}
      {cost}
    </>
  );
});

export function CheckpointList() {
  const checkpoints = useAtomValue($CheckpointList);
  return (
    <>
      {checkpoints
        .filter((checkpoint) => checkpoint.unlocked)
        .map((checkpoint) => (
          <div key={checkpoint.id}>
            <h4>
              {checkpoint.id} ({checkpoint.level})
            </h4>
            <CheckpointItem id={checkpoint.id} />
          </div>
        ))}
    </>
  );
}
