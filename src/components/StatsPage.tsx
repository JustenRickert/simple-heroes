import { useAtomValue } from "jotai";
import { $Stats } from "../state/index.ts";

export function StatsPage() {
  const stats = useAtomValue($Stats);
  return (
    <>
      <p>{stats.totalManifestsCompleted} total manifests completed</p>
      <p>{stats.totalPointsCollected} total points collected</p>
    </>
  );
}
