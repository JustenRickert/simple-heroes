import { Messenger, MessengerId } from "../types.ts";
import { mapRecord } from "../util/map-record.ts";
import { uniqueId } from "../util/unique-id.ts";
import { CONFIG_MESSENGER_EVENTS } from "./config-events.ts";
import { CONFIG_MESSENGER_MUTATIONS } from "./config-mutations.ts";
import { makeMessengerActivityWork } from "./make-messenger-activity-work.ts";

export function makeMessenger(): Messenger {
  const id: MessengerId = `messenger-${uniqueId()}`;
  return {
    id,
    activity: makeMessengerActivityWork(),
    experience: 0,
    level: 1,
    mutations: mapRecord(() => false, CONFIG_MESSENGER_MUTATIONS),
    events: mapRecord(
      (config) => ({
        id: config.id,
        count: 0,
        wins: 0,
      }),
      CONFIG_MESSENGER_EVENTS
    ),
    notifications: [],
  };
}
