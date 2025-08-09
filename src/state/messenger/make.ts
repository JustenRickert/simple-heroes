import { ActivityType, Messenger, PlaceId } from "../../types.ts";
import { uniqueId } from "../../util/unique-id.ts";

export function makeMessenger(): Messenger {
  return {
    id: `messenger-${uniqueId()}`,
    money: 0,
    experience: 0,
    level: 1,
    // energy: 10,
    // energyMax: 10,
    activity: {
      type: ActivityType.Rest,
      placeId: PlaceId.Downtown,
      startTime: Date.now(),
    },
  };
}
