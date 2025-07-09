import { Checkpoint } from "./types.ts";
import { invariant } from "./util/invariant.ts";
import { sample } from "./util/sample.ts";

type Graph = {
  [key in Checkpoint]: Checkpoint[];
};

export const GRAPH: Graph = {
  [Checkpoint.Central]: [Checkpoint.DowntownEast, Checkpoint.DowntownWest],
  [Checkpoint.DowntownEast]: [Checkpoint.Central, Checkpoint.CedarRiverside],
  [Checkpoint.DowntownWest]: [Checkpoint.Central],
  [Checkpoint.CedarRiverside]: [Checkpoint.DowntownEast],
};

export function randomWalk(start: Checkpoint, distance: number) {
  invariant(distance > 0);
  let currentCheckpoint = start;
  const path: Checkpoint[] = [currentCheckpoint];
  while (path.length < distance) {
    currentCheckpoint = sample(GRAPH[currentCheckpoint]);
    path.push(currentCheckpoint);
  }
  return path;
}
