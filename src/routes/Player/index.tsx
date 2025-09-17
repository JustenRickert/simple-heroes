import "./index.css";

import { useAtomValue } from "jotai";

import { AnimatedNumberValue } from "../../components/AnimatedNumberValue.tsx";
import { buyUpgrade, tax } from "../../player/reducers.ts";
import {
  $Gold,
  $Spirit,
  $Stats,
  $Upgrades,
  setGameState,
} from "../../state/index.ts";
import { $NextHeroCost } from "../../hero/next-cost.ts";
import { hireHero } from "../../hero/reducers/hire-hero.ts";
import { CONFIG_PLAYER_UPGRADE_LIST } from "../../player/config-upgrade.ts";

function Heroes() {
  const gold = useAtomValue($Gold);
  const stats = useAtomValue($Stats);
  const nextHeroCost = useAtomValue($NextHeroCost);

  if (stats.gold_alltime < 10) return null;

  return (
    <>
      <p>Hire another hero for {nextHeroCost}</p>
      <button
        disabled={gold < nextHeroCost}
        type="button"
        onClick={() => setGameState(hireHero())}
      >
        Hire
      </button>
    </>
  );
}

function Upgrades() {
  const gold = useAtomValue($Gold);
  const spirit = useAtomValue($Spirit);
  const upgrades = useAtomValue($Upgrades);
  return (
    <table>
      <tbody>
        {CONFIG_PLAYER_UPGRADE_LIST.filter(
          (config) => !upgrades[config.id]
        ).map((config) => (
          <tr key={config.id}>
            <th>{config.id}</th>

            <td>
              <p>{config.flavortext}</p>
            </td>

            <td>
              {Boolean(config.cost.gold) && config.cost.gold + " gold<br>"}
              <p style={{ whiteSpace: "nowrap" }}>
                {Boolean(config.cost.spirit) && config.cost.spirit + " spirit"}
              </p>
            </td>

            <td>
              <button
                disabled={
                  (!config.cost.gold || gold < config.cost.gold) &&
                  (!config.cost.spirit || spirit < config.cost.spirit)
                }
                type="button"
                onClick={() => setGameState(buyUpgrade(config))}
              >
                buy
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function RoutePlayer() {
  const gold = useAtomValue($Gold);
  return (
    <div>
      <h2>Player</h2>

      <p>
        <AnimatedNumberValue number={gold} /> gold. Collect taxes for more.
      </p>

      <button type="button" onClick={() => setGameState(tax())}>
        collect taxes
      </button>

      <Heroes />

      <Upgrades />
    </div>
  );
}
