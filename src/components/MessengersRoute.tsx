import { useAtomValue } from "jotai";

import {
  $AllManifestsList,
  $Messenger,
  $Ui,
  setGameState,
} from "../state/index.ts";
import { startMessengerManifestingActivity } from "../state/reducers/messenger-activity.ts";
import { setSelectedMessengerId } from "../state/reducers/route.ts";
import { type MessengerId, type MessengerUpgrades, Page } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { MessengerActivity } from "./MessengerActivity.tsx";
import { MessengerList } from "./MessengerList.tsx";
import { levelUpExperienceCost } from "../state/messenger.ts";
import { levelUpMessenger } from "../state/reducers/messenger-leveling.ts";

function Breadcrumb() {
  return (
    <nav>
      <button onClick={() => setGameState(setSelectedMessengerId(""))}>
        {"< Messengers"}
      </button>
    </nav>
  );
}

function MessengerAvailableManifests({ id }: { id: MessengerId }) {
  const manifests = useAtomValue($AllManifestsList);
  const messenger = useAtomValue($Messenger(id));
  return (
    <ul>
      {manifests.map((manifest) => (
        <li key={manifest.id}>
          level {manifest.level}: {manifest.checkpoints.join(", ")}{" "}
          <button
            disabled={Boolean(messenger.activity)}
            onClick={() =>
              setGameState(startMessengerManifestingActivity(id, manifest))
            }
          >
            send
          </button>
        </li>
      ))}
    </ul>
  );
}

function MessengerLeveling({ id }: { id: MessengerId }) {
  const messenger = useAtomValue($Messenger(id));
  const cost = levelUpExperienceCost(messenger);
  const upgradeKeys: (keyof MessengerUpgrades)[] = [
    "points",
    "sprinting",
    "punching",
    "descending",
    "climbing",
  ];
  return (
    <>
      <p>cost {levelUpExperienceCost(messenger)}xp</p>
      {upgradeKeys.map((key) => (
        <p>
          {key} level {messenger.upgrades[key].level}
        </p>
      ))}
      <button
        disabled={cost > messenger.experience}
        onClick={() => setGameState(levelUpMessenger(id))}
      >
        upgrade
      </button>
    </>
  );
}

function SelectedMessenger({ id }: { id: MessengerId }) {
  const messenger = useAtomValue($Messenger(id));
  return (
    <section>
      {messenger.id} (level {messenger.level})
      <br />
      {messenger.location}
      <br />
      {messenger.experience}xp
      <MessengerActivity id={id} />
      <MessengerAvailableManifests id={id} />
      <MessengerLeveling id={id} />
    </section>
  );
}

export function MessengersRoute() {
  const ui = useAtomValue($Ui);
  invariant(ui.page === Page.Messengers);
  if (ui.selectedMessengerId) {
    return (
      <>
        <Breadcrumb />
        <SelectedMessenger id={ui.selectedMessengerId} />
      </>
    );
  }
  return <MessengerList />;
}
