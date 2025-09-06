import "./SidebarNav.css";
import AUTORENEW from "../../assets/autorenew.svg";

import { useAtomValue } from "jotai";
import { CONFIG_ACHIEVEMENT_LIST } from "../achievements/config-achievement.ts";
import {
  $Achievements,
  $Hero,
  $HeroIds,
  $Ui,
  setGameState,
} from "../state/index.ts";
import { updateUi } from "../state/reducers/update-ui.ts";
import { HeroId, Route } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { styles } from "../util/styles.ts";
import { MessengerProgress } from "./Progress.tsx";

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

function MessengerLink({ id }: { id: HeroId }) {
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
        </a>
        {hero.automationQuestId && (
          <img height={24} width={24} src={AUTORENEW} />
        )}
      </div>
      <MessengerProgress messenger={hero} />
    </div>
  );
}

export function SidebarNav() {
  const messengerIds = useAtomValue($HeroIds);

  const messengerLinks = (
    <>
      <h4>Heroes</h4>
      {messengerIds.map((id) => (
        <MessengerLink id={id} key={id} />
      ))}
    </>
  );

  return (
    <nav className="sidebar-nav">
      <h3>Links</h3>
      <PlayerLink />
      <AchievementsLink />

      {messengerIds.length > 0 && messengerLinks}
    </nav>
  );
}
