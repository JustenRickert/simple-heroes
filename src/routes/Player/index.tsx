import "./index.css";

import { useAtomValue } from "jotai";

import { CONFIG_PLAYER_UPGRADE_LIST } from "../../player/config.ts";
import { buyUpgrade } from "../../player/reducers.ts";
import { $Money, $Stats, $Upgrades, setGameState } from "../../state/index.ts";
import { PlayerActivityTable } from "./PlayerActivityTable.tsx";

function CardPlayerUpgrades() {
  const upgrades = useAtomValue($Upgrades);
  const money = useAtomValue($Money);
  const stats = useAtomValue($Stats);

  const upgradesEl = CONFIG_PLAYER_UPGRADE_LIST.filter((config) => {
    if (config.excludedBy?.some((id) => upgrades[id])) return false;
    if (!config.unlockedBy) return true;
    return config.unlockedBy.every((id) => upgrades[id]);
  })
    .filter(
      (config) =>
        !upgrades[config.id] && stats.money_alltime > (1 / 8) * config.cost
    )
    .map((config) => (
      <li key={config.id}>
        <button
          disabled={money < config.cost}
          type="button"
          onClick={() => setGameState(buyUpgrade(config.id))}
        >
          {config.id}
        </button>
      </li>
    ));

  return (
    <div className="card card-player-upgrades">
      {upgradesEl.length ? <ul>{upgradesEl}</ul> : <p>None available</p>}
    </div>
  );
}

export function RoutePlayer() {
  return (
    <div>
      <h2>Player</h2>
      <PlayerActivityTable />

      <h3>Upgrades</h3>
      <CardPlayerUpgrades />
    </div>
  );
}
