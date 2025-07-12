import { useAtomValue } from "jotai";

import { $Points } from "../state/index.ts";

export function GameStats() {
  const points = useAtomValue($Points);
  return (
    <div>
      <p>{points}</p>
    </div>
  );
}
