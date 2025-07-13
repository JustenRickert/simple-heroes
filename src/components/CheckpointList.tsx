import { useAtomValue } from "jotai";
import { Checkpoint } from "../types.ts";
import { $Checkpoint } from "../state/index.ts";

function CheckpointItem({ checkpoint }: { checkpoint: Checkpoint }) {
  const manifests = useAtomValue($Checkpoint(checkpoint));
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
}

export function CheckpointList() {
  return (
    <>
      {Object.values(Checkpoint).map((checkpoint) => (
        <div key={checkpoint}>
          <h4>{checkpoint}</h4>
          <CheckpointItem checkpoint={checkpoint} />
        </div>
      ))}
    </>
  );
}
