import { useState } from "react";
import { atom, useAtomValue } from "jotai";
import { atomFamily } from "jotai/utils";

import CHEVRON_RIGHT from "../../../assets/chevron-right.svg";

import {
  CONFIG_BATTLE_LIST,
  CONFIG_BATTLES,
  ConfigBattle,
  questSuccessProbability,
} from "../../hero/config-quests.ts";
import { $Heroes, $SelectedHero, setGameState } from "../../state/index.ts";
import { setHeroTransientBattling } from "../../hero/reducers/set-hero-state.ts";
import { styles } from "../../util/styles.ts";
import { HeroId, HeroTransientType } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";

const $QuestSuccessProbability = atomFamily(
  ({ heroId, config }: { heroId: HeroId; config: ConfigBattle }) =>
    atom((get) => {
      const heroes = get($Heroes);
      return questSuccessProbability(heroId, config, {
        heroes,
      });
    })
);

// $QuestSuccessProbability.setShouldRemove(
//   (_, { heroId }) => !(heroId in $Heroes)
// );

function EventRowCollapsibleContent({
  config,
  open,
}: {
  config: ConfigBattle;
  open: boolean;
}) {
  console.log("yo suh");
  console.log("twic");
  const hero = useAtomValue($SelectedHero);
  // const successProbability = useAtomValue(
  //   $QuestSuccessProbability({
  //     heroId: hero.id,
  //     config,
  //   })
  // );
  return (
    <div
      className={styles("collapsible-content", {
        open,
      })}
    >
      <p>{config.flavortext}</p>
      {/* <p>{successProbability} chance of success</p> */}
    </div>
  );
}

function EventRowCollapsible({ config }: { config: ConfigBattle }) {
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
            disabled={hero.transient.type !== HeroTransientType.Nothing}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setGameState(setHeroTransientBattling(hero.id, config));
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
        {CONFIG_BATTLE_LIST.map((config) => (
          <EventRowCollapsible key={config.id} config={config} />
        ))}
      </tbody>
    </table>
  );
}
