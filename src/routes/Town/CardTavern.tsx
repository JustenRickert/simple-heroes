import { useAtomValue } from "jotai";
import { JSX } from "react";
import {
  CONFIG_PLAYER_UPGRADES,
  ConfigPlayerUpgradeId,
} from "../../player/config-upgrade.ts";
import { buyUpgrade } from "../../player/reducers.ts";
import { questRepresentativeLevel } from "../../quest/representative-level.ts";
import { $Gold, $Quests, $Upgrades, setGameState } from "../../state/index.ts";
import { invariant } from "../../util/invariant.ts";
import { keys } from "../../util/keys.ts";
import { values } from "../../util/values.ts";
import { QuestType } from "../../types.ts";
import { addRandomQuest } from "../../quest/reducers/add-quest.ts";
import { questGoldCost } from "../../quest/cost-by-type.ts";
import { removeQuest } from "../../quest/reducers/remove-quest.ts";
import { $MaxQuestCount } from "../../quest/max-quest-count.ts";

export function TavernContent() {
  const gold = useAtomValue($Gold);
  const quests = useAtomValue($Quests);
  const maxQuestCount = useAtomValue($MaxQuestCount);
  return (
    <>
      <p>{keys(quests).length} quests</p>
      {values(QuestType).map((type) => (
        <button
          key={type}
          disabled={
            gold < questGoldCost(type) || keys(quests).length >= maxQuestCount
          }
          type="submit"
          onClick={() => setGameState(addRandomQuest(type))}
        >
          Buy {type} Quest ({questGoldCost(type)})
        </button>
      ))}
      <table>
        <thead>
          <tr>
            <th>level</th>
            <th>type</th>
            <th>battles (remaining)</th>
          </tr>
        </thead>
        <tbody>
          {values(quests).map((quest) => (
            <tr key={quest.id}>
              <td>{questRepresentativeLevel(quest)}</td>
              <td>{quest.type}</td>
              <td>
                {quest.battles.length} (
                {quest.battles.filter((b) => !b.completed).length})
              </td>
              <td>
                <button
                  type="button"
                  disabled={Boolean(quest.inProgressHeroId)}
                  onClick={() => setGameState(removeQuest(quest.id))}
                >
                  remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function BuyTavern() {
  const gold = useAtomValue($Gold);

  const config = CONFIG_PLAYER_UPGRADES[ConfigPlayerUpgradeId.Tavern];
  invariant(config.cost.gold);
  return (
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
}

export function CardTavern() {
  const { [ConfigPlayerUpgradeId.Tavern]: tavernBought } =
    useAtomValue($Upgrades);

  let content: JSX.Element;
  if (!tavernBought) content = <BuyTavern />;
  else
    content = (
      <div>
        <TavernContent />
      </div>
    );

  return (
    <div className="card">
      <h3>Tavern</h3>
      {content}
    </div>
  );
}
