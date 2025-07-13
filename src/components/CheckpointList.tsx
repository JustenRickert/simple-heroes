import { useAtomValue } from "jotai";
import { Checkpoint } from "../types.ts";
import { $Checkpoint } from "../state/index.ts";

function CheckpointItem({ checkpoint }: { checkpoint: Checkpoint }) {
  const manifests = useAtomValue($Checkpoint(checkpoint));
  console.log(manifests);
  return <>{manifests.map((m) => m.id).join(", ")}</>;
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
