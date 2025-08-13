import {
  type Checkpoint,
  CheckpointId,
  Elevation,
  type GameState,
} from "./types-old.ts";
import { invariant } from "./util/invariant.ts";
import { sample } from "./util/sample.ts";

type Graph = {
  [key in CheckpointId]: {
    elevation: Elevation;
  };
};

type Edge = {
  source: CheckpointId;
  target: CheckpointId;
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
  {
    source: CheckpointId.Central,
    target: CheckpointId.DowntownEast,
    length: 1,
  },
  {
    source: CheckpointId.Central,
    target: CheckpointId.DowntownWest,
    length: 1,
  },
  { source: CheckpointId.Central, target: CheckpointId.NorthLoop, length: 1 },
  { source: CheckpointId.Central, target: CheckpointId.NorthEast, length: 2 },
  {
    source: CheckpointId.NorthLoop,
    target: CheckpointId.DowntownWest,
    length: 2,
  },
  {
    source: CheckpointId.NorthEast,
    target: CheckpointId.DowntownEast,
    length: 2,
  },
  {
    source: CheckpointId.DowntownEast,
    target: CheckpointId.CedarRiverside,
    length: 2,
  },
].flatMap((edge) => [edge, reverseEdge(edge)]);

export const EDGES_BY_CHECKPOINT = EDGES.reduce(
  (acc, edge) => {
    acc[edge.source] ??= [];
    acc[edge.source].push(edge);
    return acc;
  },
  {} as Record<CheckpointId, Edge[]>
);

export const GRAPH: Graph = {
  [CheckpointId.DowntownEast]: {
    elevation: Elevation.Low,
  },
  [CheckpointId.DowntownWest]: {
    elevation: Elevation.High,
  },
  [CheckpointId.NorthLoop]: {
    elevation: Elevation.High,
  },
  [CheckpointId.NorthEast]: {
    elevation: Elevation.Low,
  },
  [CheckpointId.Central]: {
    elevation: Elevation.Low,
  },
  [CheckpointId.CedarRiverside]: {
    elevation: Elevation.High,
  },
};

export function randomWalk(
  start: CheckpointId,
  distance: number,
  state: GameState
) {
  invariant(distance > 0);
  let currentCheckpoint = start;
  const path: CheckpointId[] = [currentCheckpoint];
  while (path.length < distance) {
    const unlockedEdgeList = EDGES_BY_CHECKPOINT[currentCheckpoint].filter(
      ({ target }) => state.checkpoints[target].unlocked
    );
    currentCheckpoint = sample(unlockedEdgeList).target;
    path.push(currentCheckpoint);
  }
  return path;
}

// TODO type me ._.
// TODO length function
// TODO A* better?
export function shortestPath(from: CheckpointId, to: CheckpointId) {
  const Q = new Set<CheckpointId>();
  const prev: { [id in CheckpointId]: CheckpointId } = {};
  const dist: { [id in CheckpointId]: number } = {};
  const adj: { [id in CheckpointId]: { [id in CheckpointId]?: number } } = {};

  const vertex_with_min_dist = (
    Q: Set<CheckpointId>,
    dist: { [id in CheckpointId]: number }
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
    return [S, len] as [CheckpointId[], number];
  }
}
