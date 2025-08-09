import { useMemo } from "react";
import { GraphCanvas } from "reagraph";

import { GRAPH, EDGES } from "../graph.ts";

export function CheckpointGraph() {
  const nodes = useMemo(
    () =>
      Object.entries(GRAPH).map(([id]) => ({
        id,
        label: id,
      })),
    []
  );

  const edges = useMemo(
    () =>
      EDGES.map((e) => ({
        id: `${e.source}/${e.target}`,
        source: e.source,
        target: e.target,
        label: "",
      })),
    []
  );

  return (
    <div style={{ position: "relative", height: "100%", width: "100%" }}>
      <GraphCanvas nodes={nodes} edges={edges} />
    </div>
  );
}
