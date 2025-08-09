import { match } from "ts-pattern";

import {
  CONFIG_PLACE_GRAPH,
  CONFIG_PLACES,
  ConfigActivity,
  ConfigActivityJob,
  ConfigActivityRace,
} from "../../places/config.ts";
import { ActivityType, Messenger } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";

export function messengerActivityDurationJob(messenger: Messenger): number;
export function messengerActivityDurationJob(
  messenger: Messenger,
  configActivity: ConfigActivityJob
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

export function messengerActivityDurationRace(messenger: Messenger): number;
export function messengerActivityDurationRace(
  messenger: Messenger,
  configActivity: ConfigActivityRace
): number;
export function messengerActivityDurationRace(
  messenger: Messenger,
  configActivity?: ConfigActivityRace
) {
  if (!configActivity) {
    invariant(messenger.activity.type === ActivityType.Race);
    const config =
      CONFIG_PLACES[messenger.activity.placeId].activities[
        messenger.activity.name
      ];
    invariant(config.type === ActivityType.Race);
    configActivity = config;
  }
  const RATE = 0.05;
  const difficulty = configActivity.level - messenger.level;
  return configActivity.duration * (1 + RATE) ** difficulty;
}

// TODO(?)
export function messengerActivityDurationRest(_messenger: Messenger) {
  return 5e3;
}
export function messengerActivityDurationTravel(messenger: Messenger): number;
export function messengerActivityDurationTravel(
  messenger: Messenger,
  config: ConfigActivity
): number;
export function messengerActivityDurationTravel(
  messenger: Messenger,
  config?: ConfigActivity
) {
  let distance: number | undefined;
  if (!config && messenger.activity.type === ActivityType.Travel) {
    distance =
      CONFIG_PLACE_GRAPH[messenger.activity.placeId].edges[
        messenger.activity.placeIdTo
      ];
  } else if (config) {
    distance =
      CONFIG_PLACE_GRAPH[messenger.activity.placeId].edges[config.placeId];
  }
  invariant(distance, "Place must be able to be traveled to", {
    messenger,
    config,
  });
  const MS_PER_DISTANCE_UNIT = 5e3;
  return MS_PER_DISTANCE_UNIT * distance;
}

// TODO Is this really the right way to do it? The variants functions have the
// same implementation...
export function messengerActivityDuration(
  messenger: Messenger,
  configActivity: ConfigActivity
) {
  switch (configActivity.type) {
    case ActivityType.Job:
      return messengerActivityDurationJob(messenger, configActivity);
    case ActivityType.Race:
      return messengerActivityDurationRace(messenger, configActivity);
    default:
      throw new Error("not implemented");
  }
}
