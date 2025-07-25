import { useAtomValue } from "jotai";
import { memo, useEffect, useState } from "react";

import { levelCheckpointCost } from "../state/checkpoint.ts";
import { ManifestId } from "../state/config-checkpoint.ts";
import {
  $Checkpoint,
  $CheckpointList,
  $Manifest,
  $ManifestListByCheckpoint,
  $MessengersFree,
  $Points,
  setGameState,
} from "../state/index.ts";
import { levelUpCheckpoint } from "../state/reducers/checkpoint-leveling.ts";
import type { CheckpointId } from "../types.ts";
import { messengerManifestSuccessChance } from "../state/messenger.ts";
import { startMessengerManifestingActivity } from "../state/reducers/start-messenger-manifesting-activity.ts";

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

export function CheckpointManifestItem({ id }: { id: ManifestId }) {
  const manifest = useAtomValue($Manifest(id));
  const duration =
    manifest.ephemeral &&
    manifest.ephemeral.duration + manifest.ephemeral.startTime - Date.now();
  const messengers = useAtomValue($MessengersFree);
  return (
    <>
      <h4>{manifest.id}</h4>
      {manifest.ephemeral &&
        duration &&
        (manifest.ephemeral.state === "active" ? (
          <>
            Active for <Timer duration={manifest.ephemeral.duration} />
          </>
        ) : (
          <>
            Inactive for <Timer duration={duration} />
          </>
        ))}
      {messengers.map((messenger) => {
        const successChance = messengerManifestSuccessChance(
          messenger,
          manifest
        );
        return (
          <button
            key={messenger.id}
            type="button"
            onClick={() =>
              setGameState(
                startMessengerManifestingActivity(messenger.id, manifest)
              )
            }
          >
            send {messenger.id.slice(10)} ({(100 * successChance).toFixed(0)}%)
          </button>
        );
      })}
    </>
  );
}

export const CheckpointItem = memo(function ({ id }: { id: CheckpointId }) {
  const points = useAtomValue($Points);
  const checkpoint = useAtomValue($Checkpoint(id));
  const manifests = useAtomValue($ManifestListByCheckpoint(id));
  const cost = levelCheckpointCost(checkpoint);
  return (
    <>
      {checkpoint.culture} culture
      <ul>
        {manifests
          .filter((manifest) => manifest.unlocked)
          .filter(
            (manifest) =>
              !manifest.ephemeral || manifest.ephemeral.state === "active"
          )
          .map((manifest) => {
            return (
              <li key={manifest.id}>
                <CheckpointManifestItem id={manifest.id} />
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
