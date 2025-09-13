import { useAtomValue } from "jotai";
import { JSX } from "react";
import {
  CONFIG_PLAYER_UPGRADES,
  ConfigPlayerUpgradeId,
} from "../../player/config-upgrade.ts";
import { buyUpgrade } from "../../player/reducers.ts";
import { $Gold, $Quests, $Upgrades, setGameState } from "../../state/index.ts";
import { keys } from "../../util/keys.ts";
import { invariant } from "../../util/invariant.ts";
import { values } from "../../util/values.ts";
import { Quest } from "../../types.ts";
import { CONFIG_BATTLES } from "../../hero/config-quests.ts";

function questRepresentativeLevel(quest: Quest) {
  return Math.round(
    Math.sqrt(
      quest.battles.reduce((s, b) => {
        const config = CONFIG_BATTLES[b.configId];
        return s + config.level ** 2;
      }, 0)
    )
  );
}

function QuestList() {
  const quests = useAtomValue($Quests);
  return (
    <>
      <p>{keys(quests).length} quests</p>
      <ul>
        {values(quests).map((q) => (
          <li key={q.id}>level {questRepresentativeLevel(q)}</li>
        ))}
      </ul>
    </>
  );
}

function TavernCard() {
  const { [ConfigPlayerUpgradeId.Tavern]: tavernBought } =
    useAtomValue($Upgrades);
  const gold = useAtomValue($Gold);

  const config = CONFIG_PLAYER_UPGRADES[ConfigPlayerUpgradeId.Tavern];
  invariant(config.cost.gold);

  let content: JSX.Element;
  if (!tavernBought)
    content = (
      <>
        <p>Costs {config.cost.gold} gold</p>
        <button
          disabled={config.cost.gold > gold}
          type="button"
          onClick={() => setGameState(buyUpgrade(config))}
        >
          buy
        </button>
      </>
    );
  else
    content = (
      <div>
        <QuestList />
      </div>
    );

  return (
    <div className="card">
      <h3>Tavern</h3>
      {content}
      {/** TODO Progress for tavern quests! We'll need this is order to generate
      tavern quests offline also */}
    </div>
  );
}

export function RouteTown() {
  return (
    <div>
      <h2>Town</h2>
      <TavernCard />
    </div>
  );
}
