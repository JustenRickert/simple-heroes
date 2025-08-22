import "./index.css";

import { CardPlayerActivityTable as CardPlayerActivityTable } from "./CardPlayerActivityTable.tsx";
import { CardPlayerUpgradesTable } from "./CardPlayerUpgradesTable.tsx";

export function RoutePlayer() {
  return (
    <div>
      <h2>Player</h2>
      <CardPlayerActivityTable />

      <h3>Upgrades</h3>
      <CardPlayerUpgradesTable />
    </div>
  );
}
