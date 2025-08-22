import { useAtomValue } from "jotai";

import { CONFIG_PLAYER_UPGRADE_LIST } from "../../player/config.ts";
import { buyUpgrade } from "../../player/reducers.ts";
import { $Upgrades, $Money, $Stats, setGameState } from "../../state/index.ts";

export function CardPlayerUpgradesTable() {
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
      <tr key={config.id}>
        <th className="text" align="left">
          {config.id}
        </th>

        <td className="description">
          <p>{config.flavortext}</p>
        </td>

        <td className="cost" align="right">
          ${config.cost}
        </td>

        <td className="action">
          <button
            disabled={money < config.cost}
            type="button"
            onClick={() => setGameState(buyUpgrade(config.id))}
          >
            buy
          </button>
        </td>
      </tr>
    ));

  return (
    <div className="card card-player-upgrades">
      {upgradesEl.length ? (
        <table>
          <tbody>{upgradesEl}</tbody>
        </table>
      ) : (
        <p>None available</p>
      )}
    </div>
  );
}
