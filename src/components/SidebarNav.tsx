import { useAtomValue } from "jotai";
import {
  $Achievements,
  $Activity,
  $Messenger,
  $MessengerIds,
  $Money,
  $Stats,
  $Ui,
  setGameState,
} from "../state/index.ts";
import { styles } from "../util/styles.ts";
import { MessengerId, MessengerStateType, Route } from "../types.ts";
import { updateUi } from "../state/reducers/update-ui.ts";
import { MessengerProgress, Progress } from "./Progress.tsx";
import { CONFIG_ACHIEVEMENT_LIST } from "../achievements/config-achievement.ts";
import { invariant } from "../util/invariant.ts";
import { $NextMessengerCost } from "../messenger/next-cost.ts";
import { buyMessenger } from "../messenger/reducers/index.ts";
import { Tooltip } from "./Tooltip.tsx";

function PlayerLink() {
  const activity = useAtomValue($Activity);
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
      <Progress state={activity} />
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

function MessengerLink({ id }: { id: MessengerId }) {
  const messenger = useAtomValue($Messenger(id));
  const ui = useAtomValue($Ui);

  const navigate = () =>
    setGameState(
      updateUi({
        route: Route.Messenger,
        selectedMessengerId: id,
      })
    );

  invariant(ui.selectedMessengerId);
  return (
    <div
      onKeyDown={(e) => {
        if (["Enter", " "].some((key) => e.key === key)) {
          e.preventDefault();
          navigate();
        }
      }}
      className={styles("link", {
        selected: ui.route === Route.Messenger && ui.selectedMessengerId === id,
      })}
    >
      <a key={id} tabIndex={0} onClick={navigate}>
        {id.slice(10)}
      </a>
      <MessengerProgress messenger={messenger} />
    </div>
  );
}

export function SidebarNav() {
  const messengerIds = useAtomValue($MessengerIds);
  const nextMessengerCost = useAtomValue($NextMessengerCost);
  const money = useAtomValue($Money);
  const stats = useAtomValue($Stats);

  const messengerLinks = (
    <>
      <h4>Messengers</h4>
      {messengerIds.map((id) => (
        <MessengerLink id={id} key={id} />
      ))}
      <button
        type="button"
        disabled={money < nextMessengerCost}
        onClick={() => setGameState(buyMessenger())}
      >
        Hire messenger
        <Tooltip text={`$${nextMessengerCost}`} direction="right" />
      </button>
    </>
  );

  return (
    <nav className="sidebar-nav">
      <h3>Links</h3>
      <PlayerLink />
      <AchievementsLink />

      {(messengerIds.length > 0 ||
        stats.money_alltime > (1 / 5) * nextMessengerCost) &&
        messengerLinks}
    </nav>
  );
}
