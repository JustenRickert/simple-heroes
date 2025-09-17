import AUTORENEW from "../../assets/autorenew.svg";
import HEALING from "../../assets/healing.svg";
import "./SidebarNav.css";

import { useAtomValue } from "jotai";
import { CONFIG_ACHIEVEMENT_LIST } from "../achievements/config-achievement.ts";
import {
  $Achievements,
  $Hero,
  $HeroIds,
  $Quest,
  $Ui,
  setGameState,
} from "../state/index.ts";
import { updateUi } from "../state/reducers/update-ui.ts";
import {
  HeroAutomationType,
  HeroId,
  HeroTransientType,
  QuestId,
  Route,
} from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { styles } from "../util/styles.ts";
import { HeroProgress } from "./Progress.tsx";

function PlayerLink() {
  const ui = useAtomValue($Ui);
  return (
    <div
      className={styles("link", {
        selected: ui.route === Route.Player,
      })}
    >
      <a
        tabIndex={0}
        onClick={() =>
          setGameState(
            updateUi({
              route: Route.Player,
            })
          )
        }
      >
        Player
      </a>
    </div>
  );
}

function TownLink() {
  return (
    <div className={styles("link")}>
      <a
        tabIndex={0}
        onClick={() =>
          setGameState(
            updateUi({
              route: Route.Town,
            })
          )
        }
      >
        Town
      </a>
    </div>
  );
}

function AchievementsLink() {
  const ui = useAtomValue($Ui);
  const achievements = useAtomValue($Achievements);
  if (!CONFIG_ACHIEVEMENT_LIST.some((config) => achievements[config.id]))
    return null;
  return (
    <div
      className={styles("link", {
        selected: ui.route === Route.Achievements,
      })}
    >
      <a
        tabIndex={0}
        onClick={() =>
          setGameState(
            updateUi({
              route: Route.Achievements,
            })
          )
        }
      >
        Achievements
      </a>
    </div>
  );
}

function QuestBattleCount({ questId }: { questId: QuestId }) {
  const quest = useAtomValue($Quest(questId));
  return quest.battles.filter((b) => !b.completed).length;
}

function HeroLink({ id }: { id: HeroId }) {
  const hero = useAtomValue($Hero(id));
  const ui = useAtomValue($Ui);

  const navigate = () =>
    setGameState(
      updateUi({
        route: Route.Hero,
        selectedHeroId: id,
      })
    );

  invariant(ui.selectedHeroId);
  return (
    <div
      onKeyDown={(e) => {
        if (["Enter", " "].some((key) => e.key === key)) {
          e.preventDefault();
          navigate();
        }
      }}
      className={styles("link", {
        selected: ui.route === Route.Hero && ui.selectedHeroId === id,
      })}
      onClick={navigate}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a key={id} tabIndex={0}>
          {id.slice(10)}
          {hero.transient.type === HeroTransientType.Questing && (
            <>
              {" "}
              (<QuestBattleCount questId={hero.transient.questId} />)
            </>
          )}
        </a>
        <div className="icons">
          {hero.transient.type === HeroTransientType.Healing && (
            <img height={24} width={24} src={HEALING} />
          )}
          {Boolean(
            hero.automation.questIdQueue.length || hero.automation.battleId
          ) && <img height={24} width={24} src={AUTORENEW} />}
        </div>
      </div>
      <HeroProgress hero={hero} />
    </div>
  );
}

export function SidebarNav() {
  const heroIds = useAtomValue($HeroIds);

  const heroLinks = (
    <>
      <h4>Heroes</h4>
      {heroIds.map((id) => (
        <HeroLink id={id} key={id} />
      ))}
    </>
  );

  return (
    <nav className="sidebar-nav">
      <h3>Links</h3>
      <PlayerLink />
      <TownLink />
      <AchievementsLink />

      {heroIds.length > 0 && heroLinks}
    </nav>
  );
}
