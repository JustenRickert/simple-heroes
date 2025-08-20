import { useAtomValue } from "jotai";
import { useState } from "react";

import {
  CONFIG_MESSENGER_UPGRADE_LIST,
  ConfigMessengerUpgrade,
} from "../../messenger/config.ts";
import { setMessengerUpgrade } from "../../messenger/reducers/index.ts";
import { $Money, $SelectedMessenger, setGameState } from "../../state/index.ts";
import { intersperse } from "../../util/intersperse.ts";

export function MessengerPanelUpgrades() {
  const messenger = useAtomValue($SelectedMessenger);
  const money = useAtomValue($Money);

  const [hoveredConfig, setHoveredConfig] =
    useState<null | ConfigMessengerUpgrade>(null);

  return (
    <div className="messenger-panel-upgrades">
      <ul onMouseLeave={() => setHoveredConfig(null)}>
        {CONFIG_MESSENGER_UPGRADE_LIST.filter(
          (config) => !messenger.upgrades[config.id]
        ).map((config) => (
          <li key={config.id} onMouseEnter={() => setHoveredConfig(config)}>
            <button
              disabled={
                !config.requires.every((id) => messenger.upgrades[id]) ||
                config.moneyCost > money ||
                config.levelRequired > messenger.level
              }
              type="button"
              onClick={() =>
                setGameState(setMessengerUpgrade(messenger.id, config))
              }
            >
              {config.id}
            </button>
          </li>
        ))}
      </ul>

      <div>
        {hoveredConfig ? (
          <>
            <p>
              ${hoveredConfig.moneyCost} & level {hoveredConfig.levelRequired}
            </p>

            <p>{hoveredConfig.flavortext}</p>

            {Boolean(hoveredConfig.requires.length) && (
              <p>
                Requires{" "}
                {intersperse(
                  hoveredConfig.requires.map((id) => <b key={id}>{id}</b>),
                  <>, </>
                )}
              </p>
            )}
          </>
        ) : null}
      </div>
    </div>
  );
}
