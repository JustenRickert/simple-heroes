import { Checkpoint, Elevation } from "./types.ts";
import { invariant } from "./util/invariant.ts";
import { sample } from "./util/sample.ts";

type Graph = {
  [key in Checkpoint]: {
    elevation: Elevation;
  };
};

type Edge = {
  source: Checkpoint;
  target: Checkpoint;
  length: number;
};

export function reverseEdge(e: Edge): Edge {
  return {
    ...e,
    source: e.target,
    target: e.source,
  };
}

export const EDGES: Edge[] = [
  { source: Checkpoint.Central, target: Checkpoint.DowntownEast, length: 1 },
  { source: Checkpoint.Central, target: Checkpoint.DowntownWest, length: 1 },
  { source: Checkpoint.Central, target: Checkpoint.NorthLoop, length: 1 },
  { source: Checkpoint.Central, target: Checkpoint.NorthEast, length: 2 },
  {
    source: Checkpoint.DowntownEast,
    target: Checkpoint.CedarRiverside,
    length: 2,
  },
].flatMap((edge) => [edge, reverseEdge(edge)]);

export const EDGES_BY_CHECKPOINT = EDGES.reduce(
  (acc, edge) => {
    acc[edge.source] ??= [];
    acc[edge.source].push(edge);
    return acc;
  },
  {} as Record<Checkpoint, Edge[]>
);

export const GRAPH: Graph = {
  [Checkpoint.NorthLoop]: {
    elevation: Elevation.High,
  },
  [Checkpoint.NorthEast]: {
    elevation: Elevation.Low,
  },
  [Checkpoint.Central]: {
    elevation: Elevation.Low,
  },
  [Checkpoint.DowntownEast]: {
    elevation: Elevation.Low,
  },
  [Checkpoint.DowntownWest]: {
    elevation: Elevation.High,
  },
  [Checkpoint.CedarRiverside]: {
    elevation: Elevation.High,
  },
};

export function randomWalk(start: Checkpoint, distance: number) {
  invariant(distance > 0);
  let currentCheckpoint = start;
  const path: Checkpoint[] = [currentCheckpoint];
  while (path.length < distance) {
    currentCheckpoint = sample(EDGES_BY_CHECKPOINT[currentCheckpoint]).target;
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
    let v1 = EDGES[i].source;
    let v2 = EDGES[i].target;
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
