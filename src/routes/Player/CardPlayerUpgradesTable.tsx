import { useAtomValue } from "jotai";

import { CONFIG_PLAYER_UPGRADE_LIST } from "../../player/config-upgrade.ts";
import { buyUpgrade } from "../../player/reducers.ts";
import { $Money, $Stats, $Upgrades, setGameState } from "../../state/index.ts";
import { intersperse } from "../../util/intersperse.ts";

function formatMultiplierDuration(n: number) {
  if (n < 1) {
    const s = (100 * (1 - n)).toFixed(0);
    return `${s}% faster`;
  }
  const s = (100 * (n - 1)).toFixed(0);
  return `${s}% slower`;
}

function formatMultiplierMoney(n: number) {
  return (100 * (n - 1)).toPrecision(2) + "% more $";
}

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
          <span className="bold">{config.id}</span>
          <p className="description">{config.flavortext}</p>
        </th>

        {config.excludedBy ? (
          <td>
            <p className="description">
              Incompatible with{" "}
              {intersperse(
                config.excludedBy.map((id) => (
                  <span key={id} className="bold">
                    {id}
                  </span>
                )),
                <>, </>
              )}
            </p>
          </td>
        ) : (
          <td className="empty" />
        )}

        <td className="cost" align="right">
          {config.multiplier?.duration && (
            <p>{formatMultiplierDuration(config.multiplier.duration)}</p>
          )}
          {config.multiplier?.money && (
            <p>{formatMultiplierMoney(config.multiplier.money)}</p>
          )}
          {config.multiplier?.durationMax && (
            <p>{formatMultiplierDuration(config.multiplier.durationMax)} max</p>
          )}
          {config.multiplier?.moneyMax && (
            <p>{formatMultiplierMoney(config.multiplier.moneyMax)} max</p>
          )}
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
