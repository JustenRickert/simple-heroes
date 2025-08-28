import { useAtomValue } from "jotai";

import { CONFIG_ACHIEVEMENT_LIST } from "../../achievements/config-achievement.ts";
import { $Achievements } from "../../state/index.ts";
import { invariant } from "../../util/invariant.ts";

export function RouteAchievements() {
  const achievements = useAtomValue($Achievements);

  const acquired = CONFIG_ACHIEVEMENT_LIST.filter((config) =>
    Boolean(achievements[config.id])
  );
  invariant(acquired.length);

  return (
    <div>
      <ul>
        {acquired.map((config) => (
          <li key={config.id}>
            <h3>{config.id} acquired</h3>
            <p>{config.description}</p>
            {config.flavortext && <p>{config.flavortext}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
