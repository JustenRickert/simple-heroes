import { useAtomValue } from "jotai";

import { experienceToNextLevel } from "../../messenger/experience-to-next-level.ts";
import { levelUpMessenger } from "../../messenger/reducers/level-up-messenger.ts";
import { $SelectedMessenger, setGameState } from "../../state/index.ts";
import { CONFIG_MESSENGER_MUTATION_LIST } from "../../messenger/config-mutations.ts";
import { $MessengerActivityQueueCountMax } from "../../messenger/messenger-activity-event.ts";

export function CardMessengerDetailsTable() {
  const messenger = useAtomValue($SelectedMessenger);
  const experienceNeeded = experienceToNextLevel(messenger);
  const activityQueueCountMax = useAtomValue(
    $MessengerActivityQueueCountMax(messenger.id)
  );
  const mutations = CONFIG_MESSENGER_MUTATION_LIST.filter(
    (config) => messenger.mutations[config.id]
  );
  return (
    <div className="card messenger-details-table">
      <div>
        <table className="stats-table">
          <tbody>
            <tr>
              <th align="left">Level</th>
              <td className="number">{messenger.level}</td>
            </tr>

            <tr>
              <th align="left">Experience</th>
              <td className="number">{messenger.experience}xp</td>
            </tr>

            <tr>
              <th align="right">until next</th>
              <td className="number">
                {Math.max(0, experienceNeeded - messenger.experience)}xp
              </td>
            </tr>

            {activityQueueCountMax > 0 && (
              <tr>
                <th align="left">Max queueable</th>
                <td className="number">{activityQueueCountMax}</td>
              </tr>
            )}
          </tbody>
        </table>

        <button
          type="button"
          disabled={experienceNeeded > messenger.experience}
          onClick={() => setGameState(levelUpMessenger(messenger.id))}
        >
          level up
        </button>
      </div>

      {Boolean(mutations.length) && (
        <div className="mutation-details">
          {mutations.map((config) => (
            <p key={config.id}>{config.id}</p>
          ))}
        </div>
      )}
    </div>
  );
}
