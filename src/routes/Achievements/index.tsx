import { useAtomValue } from "jotai";

import { CONFIG_ACHIEVEMENT_LIST } from "../../achievements/config.ts";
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
          <li key={config.id}>{config.id} acquired</li>
        ))}
      </ul>
    </div>
  );
}
