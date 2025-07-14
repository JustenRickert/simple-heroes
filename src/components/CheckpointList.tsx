import { useAtomValue } from "jotai";
import { memo } from "react";
import { $CheckpointList, $CheckpointManifests } from "../state/index.ts";
import type { CheckpointId } from "../types.ts";

export const CheckpointItem = memo(function ({
  checkpoint,
}: {
  checkpoint: CheckpointId;
}) {
  const manifests = useAtomValue($CheckpointManifests(checkpoint));
  return (
    <ul>
      {manifests.map((m) => (
        <li key={m.id}>
          <h4>{m.id}</h4>
          {m.points}, {m.checkpoints.join(", ")}
        </li>
      ))}
    </ul>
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
            <h4>{checkpoint.id}</h4>
            <CheckpointItem checkpoint={checkpoint.id} />
          </div>
        ))}
    </>
  );
}
