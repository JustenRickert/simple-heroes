import "./index.css";

import { useAtomValue } from "jotai";

import { $SelectedMessenger, setGameState } from "../../state/index.ts";
import { levelUpExperienceCost } from "../../state/messenger/level-up-experience-cost.ts";
import { levelUpMessenger } from "../../state/reducers/level-up-messenger.ts";
import { Messenger } from "../../types.ts";
import { MessengerActivity } from "./MessengerActivity.tsx";
import { MessengersSideNav } from "./MessengersSideNav.tsx";

function MessengerUpgrade({ messenger }: { messenger: Messenger }) {
  const handleLevelup = () => {
    setGameState(levelUpMessenger(messenger.id));
  };

  return (
    <div>
      <button
        type="button"
        disabled={messenger.experience < levelUpExperienceCost(messenger)}
        onClick={() => handleLevelup()}
      >
        level up
      </button>
    </div>
  );
}

function SelectedMessenger() {
  const messenger = useAtomValue($SelectedMessenger);

  return (
    <section>
      <h3>{messenger.id}</h3>
      <p>level {messenger.level}</p>

      <h4>Upgrades</h4>
      <MessengerUpgrade messenger={messenger} />

      <h4>Stats</h4>
      <p>{messenger.activity.placeId}</p>
      <p>
        Energy {messenger.energy}/{messenger.energyMax}
      </p>
      <p>
        ${messenger.money}, {messenger.experience} exp
      </p>

      <MessengerActivity messenger={messenger} />
    </section>
  );
}

export function MessengersRoute() {
  return (
    <>
      <MessengersSideNav />
      <SelectedMessenger />
    </>
  );
}
