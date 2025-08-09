import {
  CONFIG_PLACES,
  ConfigActivity,
  ConfigActivityJob,
} from "../../places/config.ts";
import { ActivityType, Messenger } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";

export function messengerActivityDurationJob(messenger: Messenger): number;
export function messengerActivityDurationJob(
  messenger: Messenger,
  configActivity?: ConfigActivityJob
): number;
export function messengerActivityDurationJob(
  messenger: Messenger,
  configActivity?: ConfigActivityJob
) {
  if (!configActivity) {
    invariant(messenger.activity.type === ActivityType.Job);
    const config =
      CONFIG_PLACES[messenger.activity.placeId].activities[
        messenger.activity.name
      ];
    invariant(config.type === ActivityType.Job);
    configActivity = config;
  }
  const RATE = 0.05;
  const difficulty = configActivity.level - messenger.level;
  return configActivity.duration * (1 + RATE) ** difficulty;
}

export function messengerActivityDuration(
  messenger: Messenger,
  configActivity: ConfigActivity
) {
  switch (configActivity.type) {
    case ActivityType.Job:
      return messengerActivityDurationJob(messenger, configActivity);
    case ActivityType.Race:
      return undefined;
    default:
      throw new Error("not implemented");
  }
}
