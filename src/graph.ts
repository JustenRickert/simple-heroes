import { Checkpoint } from "./types.ts";
import { entries } from "./util/entries.ts";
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

export const EDGES = entries(GRAPH).flatMap(([cp, edges]) =>
  edges.map((cp2) => [cp, cp2] as const)
);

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

// TODO type me ._.
// TODO length function
// TODO A* better?
export function shortestPath(from: Checkpoint, to: Checkpoint) {
  const Q = new Set<Checkpoint>();
  const prev: { [id in Checkpoint]: Checkpoint } = {};
  const dist: { [id in Checkpoint]: number } = {};
  const adj: { [id in Checkpoint]: { [id in Checkpoint]?: number } } = {};

  const vertex_with_min_dist = (
    Q: Set<Checkpoint>,
    dist: { [id in Checkpoint]: number }
  ) => {
    let min_distance = Infinity;
    let u: string = "";

    for (let vid of Q) {
      if (dist[vid] < min_distance) {
        min_distance = dist[vid];
        u = vid;
      }
    }
    invariant(u, {
      from,
      to,
      prev,
      dist,
      adj,
      Q,
    });
    return u;
  };

  for (let i = 0; i < EDGES.length; i++) {
    let v1 = EDGES[i][0];
    let v2 = EDGES[i][1];
    let len = 1; // TODO lenFn()

    Q.add(v1);
    Q.add(v2);

    dist[v1] = Infinity;
    dist[v2] = Infinity;

    if (adj[v1] === undefined) adj[v1] = {};
    if (adj[v2] === undefined) adj[v2] = {};

    adj[v1][v2] = len;
    adj[v2][v1] = len;
  }

  dist[from] = 0;

  while (Q.size) {
    let uid = vertex_with_min_dist(Q, dist);
    let neighbors = Object.keys(adj[uid]).filter((v) => Q.has(v)); //Neighbor still in Q

    Q.delete(uid);

    if (uid === to) break; // Break when the target has been found

    for (let vid of neighbors) {
      let alt = dist[uid] + adj[uid][vid];
      if (alt < dist[vid]) {
        dist[vid] = alt;
        prev[vid] = uid;
      }
    }
  }

  {
    let uid = to;
    let S = [uid];
    let len = 0;

    while (prev[uid] !== undefined) {
      S.unshift(prev[uid]);
      len += adj[uid][prev[uid]];
      uid = prev[uid];
    }
    return [S, len] as [Checkpoint[], number];
  }
}
