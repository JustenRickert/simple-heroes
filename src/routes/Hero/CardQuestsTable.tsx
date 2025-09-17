import CHEVRON_RIGHT from "../../../assets/chevron-right.svg";
import "./CardQuestsTable.css";

import { useAtomValue } from "jotai";
import { JSX, useState } from "react";
import { GrammaticalAnd } from "../../components/GrammaticalAnd.tsx";
import { Toggle } from "../../components/Toggle.tsx";
import {
  $BattleDuration,
  $BattleSuccessProbability,
} from "../../hero/battle.ts";
import { CONFIG_BATTLE_LIST, ConfigBattle } from "../../hero/config-battles.ts";
import { $QuestSuccessProbability, questDuration } from "../../hero/quest.ts";
import {
  setAutomationBattle,
  setAutomationQuest,
} from "../../hero/reducers/set-automation.ts";
import { $AutomationCount, $MaxAutomations } from "../../player/automation.ts";
import { questRepresentativeLevel } from "../../quest/representative-level.ts";
import { $Quests, $SelectedHero, setGameState } from "../../state/index.ts";
import { Quest } from "../../types.ts";
import { formatPercentage } from "../../util/format-percentage.ts";
import { formatTime } from "../../util/format-time.ts";
import { styles } from "../../util/styles.ts";
import { values } from "../../util/values.ts";

function CollabsibleRow({
  children,
  collapsibleContent,
  collapsed,
  onCollapse,
}: {
  children: JSX.Element[];
  collapsibleContent: JSX.Element;
  collapsed: boolean;
  onCollapse: () => void;
}) {
  return (
    <>
      <tr className="row" onClick={onCollapse}>
        <td
          className={styles("chevron", {
            flipped: collapsed,
          })}
        >
          <button type="button">
            <img src={CHEVRON_RIGHT} />
          </button>
        </td>

        {children}
      </tr>

      <tr
        className={styles("collapsible-row", {
          open: !collapsed,
        })}
      >
        <td colSpan={children.length + 1}>
          <div className={styles("collapsible-content")}>
            <div>{collapsibleContent}</div>
          </div>
        </td>
      </tr>
    </>
  );
}

function CollapsibleRowQuest({ quest }: { quest: Quest }) {
  const hero = useAtomValue($SelectedHero);
  const [collapsed, setCollapsed] = useState(true);

  const maxAutomations = useAtomValue($MaxAutomations);
  const automationCount = useAtomValue($AutomationCount);
  const automationDisabled = Boolean(automationCount >= maxAutomations);
  const automationToggled = hero.automation.questIdQueue.includes(quest.id);

  const questSuccessProbability = useAtomValue(
    $QuestSuccessProbability({
      heroId: hero.id,
      questId: quest.id,
    })
  );

  return (
    <CollabsibleRow
      collapsed={collapsed}
      onCollapse={() => setCollapsed((t) => !t)}
      collapsibleContent={
        <>
          <p>
            {quest.battles.length} battles.{" "}
            <GrammaticalAnd
              words={quest.battles.map((b, i) => (
                <span
                  key={i}
                  style={{
                    textDecoration: b.completed ? "line-through" : undefined,
                  }}
                >
                  {b.configId}
                </span>
              ))}
            />
            .
          </p>
          <p>
            Rewards {quest.reward.gold} gold and {quest.reward.experience}{" "}
            experience.
          </p>
        </>
      }
    >
      <td>{formatPercentage(questSuccessProbability)}</td>

      <td className="text font-size-small">
        {formatTime(questDuration(hero, quest))}
      </td>

      <th align="left">
        {quest.id.slice(6)}{" "}
        <span className="text font-size-small">
          (difficulty {questRepresentativeLevel(quest)})
        </span>
      </th>

      <td className="text font-size-small">
        {quest.inProgressHeroId === hero.id && "(active)"}
      </td>

      <td className="action">
        <Toggle
          toggled={automationToggled}
          disabled={automationDisabled}
          onClick={(e) => {
            e.stopPropagation();
            setGameState(setAutomationQuest(hero.id, quest.id));
          }}
        />
      </td>
    </CollabsibleRow>
  );
}

function CollapsibleRowBattleContent({ config }: { config: ConfigBattle }) {
  const hero = useAtomValue($SelectedHero);
  const successChance = useAtomValue(
    $BattleSuccessProbability({
      heroId: hero.id,
      config,
    })
  );
  const questDuration = useAtomValue(
    $BattleDuration({ heroId: hero.id, config })
  );
  return (
    <>
      <p>{config.flavortext}</p>
      <p>{formatPercentage(successChance)} chance of success.</p>
      <p>{config.gold} gold</p>
      <p>{config.experience}exp</p>
      <p>{formatTime(questDuration)}</p>
      <p>{(1e3 * config.gold) / questDuration} g/s</p>
    </>
  );
}

function CollapsibleRowBattle({ config }: { config: ConfigBattle }) {
  const hero = useAtomValue($SelectedHero);
  const [collapsed, setCollapsed] = useState(true);

  const maxAutomations = useAtomValue($MaxAutomations);
  const automationCount = useAtomValue($AutomationCount);

  const automationDisabled = automationCount >= maxAutomations;
  const automationToggled = config.id === hero.automation.battleId;

  const successChance = useAtomValue(
    $BattleSuccessProbability({
      heroId: hero.id,
      config,
    })
  );

  return (
    <CollabsibleRow
      collapsed={collapsed}
      onCollapse={() => setCollapsed((t) => !t)}
      collapsibleContent={<CollapsibleRowBattleContent config={config} />}
    >
      <td>{formatPercentage(successChance)}</td>

      <th align="left">
        {config.id}{" "}
        <span className="text font-size-small">(level {config.level})</span>
      </th>

      <td className="action">
        <Toggle
          toggled={automationToggled}
          disabled={automationDisabled && !automationToggled}
          onClick={(e) => {
            e.stopPropagation();
            setGameState(setAutomationBattle(hero.id, config));
          }}
        />
      </td>
    </CollabsibleRow>
  );
}

export function CardQuestsTable() {
  const quests = useAtomValue($Quests);
  return (
    <>
      <h4>Quests</h4>
      <table className="card quests-table">
        <tbody>
          {values(quests).map((quest) => (
            <CollapsibleRowQuest key={quest.id} quest={quest} />
          ))}
        </tbody>
      </table>

      <h4>Battles</h4>
      <table className="card quests-table">
        <tbody>
          {CONFIG_BATTLE_LIST.map((config) => (
            <CollapsibleRowBattle key={config.id} config={config} />
          ))}
        </tbody>
      </table>
    </>
  );
}
