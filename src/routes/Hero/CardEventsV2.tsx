import { useState } from "react";

import { useAtomValue } from "jotai";
import CHEVRON_RIGHT from "../../../assets/chevron-right.svg";
import { CONFIG_QUEST_LIST, ConfigQuest } from "../../hero/config-quests.ts";
import { $SelectedHero } from "../../state/index.ts";
import { styles } from "../../util/styles.ts";

function EventRowCollapsibleContent({
  config,
  open,
}: {
  config: ConfigQuest;
  open: boolean;
}) {
  const hero = useAtomValue($SelectedHero);
  return (
    <div
      className={styles("collapsible-content", {
        open,
      })}
    >
      <p>{config.flavortext}</p>
    </div>
  );
}

function EventRowCollapsible({ config }: { config: ConfigQuest }) {
  const hero = useAtomValue($SelectedHero);
  const [collapsed, setCollapsed] = useState(true);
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
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              // TODO (what now?)
              //   setGameState()
            }}
          >
            start
          </button>
        </td>
      </tr>

      <tr className="collapsible">
        <td>
          <EventRowCollapsibleContent config={config} open={!collapsed} />
        </td>
      </tr>
    </>
  );
}

export function CardQuestsV2() {
  return (
    <table className="card quests-table">
      <tbody>
        {CONFIG_QUEST_LIST.map((config) => (
          <EventRowCollapsible key={config.id} config={config} />
        ))}
      </tbody>
    </table>
  );
}
