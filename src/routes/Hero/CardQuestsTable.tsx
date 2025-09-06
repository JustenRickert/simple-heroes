import "./CardQuestsTable.css";
import CHEVRON_RIGHT from "../../../assets/chevron-right.svg";

import { useAtomValue } from "jotai";
import { useState } from "react";
import { Toggle } from "../../components/Toggle.tsx";
import { CONFIG_QUEST_LIST, ConfigQuest } from "../../hero/config-quests.ts";
import { $QuestSuccessProbability } from "../../hero/quest-probability.ts";
import { setAutomation } from "../../hero/reducers/set-automation.ts";
import { setHeroStateQuesting } from "../../hero/reducers/set-hero-state.ts";
import { $AutomationCount, $MaxAutomations } from "../../player/automation.ts";
import { $SelectedHero, setGameState } from "../../state/index.ts";
import { HeroStateType } from "../../types.ts";
import { formatPercentage } from "../../util/format-percentage.ts";
import { styles } from "../../util/styles.ts";

function QuestTableRowCollapsibleContent({
  config,
  open,
}: {
  config: ConfigQuest;
  open: boolean;
}) {
  const hero = useAtomValue($SelectedHero);
  const successChance = useAtomValue(
    $QuestSuccessProbability({
      heroId: hero.id,
      config,
    })
  );
  return (
    <div
      className={styles("collapsible-content", {
        open,
      })}
    >
      <div>
        <p>{config.flavortext}</p>
        <p>{formatPercentage(successChance)} chance of success</p>
        <p>{config.money} gold</p>
        <p>{config.experience}exp</p>
      </div>
    </div>
  );
}

function QuestTableRowCollapsible({ config }: { config: ConfigQuest }) {
  const hero = useAtomValue($SelectedHero);
  const [collapsed, setCollapsed] = useState(true);

  const maxAutomations = useAtomValue($MaxAutomations);
  const automationCount = useAtomValue($AutomationCount);

  const automationDisabled = automationCount >= maxAutomations;
  const automationToggled = config.id === hero.automationQuestId;

  return (
    <>
      <tr className="overview" onClick={() => setCollapsed((t) => !t)}>
        <td
          className={styles("chevron", {
            flipped: collapsed,
          })}
        >
          <button type="button">
            <img src={CHEVRON_RIGHT} />
          </button>
        </td>

        <td>{config.level}</td>

        <th>{config.id}</th>

        <td className="action">
          <button
            disabled={hero.state.type !== HeroStateType.Nothing}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setGameState(setHeroStateQuesting(hero.id, config));
            }}
          >
            start
          </button>
          <Toggle
            toggled={automationToggled}
            disabled={automationDisabled && !automationToggled}
            onClick={(e) => {
              e.stopPropagation();
              setGameState(setAutomation(hero.id, config));
            }}
          />
        </td>
      </tr>

      <tr className="collapsible">
        <td>
          <QuestTableRowCollapsibleContent config={config} open={!collapsed} />
        </td>
      </tr>
    </>
  );
}

export function CardQuestsTable() {
  return (
    <table className="card quests-table">
      <tbody>
        {CONFIG_QUEST_LIST.map((config) => (
          <QuestTableRowCollapsible key={config.id} config={config} />
        ))}
      </tbody>
    </table>
  );
}
