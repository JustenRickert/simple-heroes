import CHEVRON_RIGHT from "../../../assets/chevron-right.svg";
import "./CardQuestsTable.css";

import { useAtomValue } from "jotai";
import { JSX, useState } from "react";
import { Toggle } from "../../components/Toggle.tsx";
import {
  $BattleDuration,
  $BattleSuccessProbability,
} from "../../hero/battle.ts";
import { CONFIG_BATTLE_LIST, ConfigBattle } from "../../hero/config-battles.ts";
import { $QuestSuccessProbability } from "../../hero/quest.ts";
import {
  setAutomationBattle,
  setAutomationQuest,
} from "../../hero/reducers/set-automation.ts";
import { setHeroTransientBattling } from "../../hero/reducers/set-hero-state.ts";
import { $AutomationCount, $MaxAutomations } from "../../player/automation.ts";
import { $Quests, $SelectedHero, setGameState } from "../../state/index.ts";
import { HeroAutomationType, HeroTransientType, Quest } from "../../types.ts";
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
        <td>
          <div className={styles("collapsible-content")}>
            {collapsibleContent}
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
  const automationDisabled = Boolean(
    quest.inProgressHeroId || automationCount >= maxAutomations
  );
  const automationToggled =
    (hero.transient.type === HeroTransientType.Questing &&
      quest.id === hero.transient.questId) ||
    (hero.automation.type === HeroAutomationType.Quest &&
      quest.id === hero.automation.questId);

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
          <p>{quest.battles.length} battles</p>
          <p>
            {quest.battles.map((b, i) => (
              <span
                key={i}
                style={{
                  textDecoration: b.completed ? "line-through" : undefined,
                }}
              >
                {b.configId}
              </span>
            ))}
          </p>
          <p>{formatPercentage(questSuccessProbability)}</p>
        </>
      }
    >
      <th>{quest.id.slice(6)}</th>
      <td className="action">
        <button type="button">start</button>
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
    <div>
      <p>{config.flavortext}</p>
      <p>{formatPercentage(successChance)} chance of success.</p>
      <p>{config.gold} gold</p>
      <p>{config.experience}exp</p>
      <p>{formatTime(questDuration)}</p>
      <p>{(1e3 * config.gold) / questDuration} g/s</p>
    </div>
  );
}

function CollapsibleRowBattle({ config }: { config: ConfigBattle }) {
  const hero = useAtomValue($SelectedHero);
  const [collapsed, setCollapsed] = useState(true);

  const maxAutomations = useAtomValue($MaxAutomations);
  const automationCount = useAtomValue($AutomationCount);

  const automationDisabled = automationCount >= maxAutomations;
  const automationToggled =
    hero.automation.type === HeroAutomationType.Battle &&
    config.id === hero.automation.battleId;

  return (
    <CollabsibleRow
      collapsed={collapsed}
      onCollapse={() => setCollapsed((t) => !t)}
      collapsibleContent={<CollapsibleRowBattleContent config={config} />}
    >
      <td>{config.level}</td>

      <th>{config.id}</th>

      <td className="action">
        <button
          disabled={hero.transient.type !== HeroTransientType.Nothing}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setGameState(setHeroTransientBattling(hero.id, config));
          }}
        >
          start
        </button>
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
    <table className="card quests-table">
      <tbody>
        {values(quests).map((quest) => (
          <CollapsibleRowQuest key={quest.id} quest={quest} />
        ))}
        {CONFIG_BATTLE_LIST.map((config) => (
          <CollapsibleRowBattle key={config.id} config={config} />
        ))}
      </tbody>
    </table>
  );
}
