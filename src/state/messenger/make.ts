import { ActivityType, Messenger, PlaceId } from "../../types-old.ts";
import { uniqueId } from "../../util/unique-id.ts";

export function makeMessenger(): Messenger {
  return {
    id: `messenger-${uniqueId()}`,
    activity: {
      type: ActivityType.Rest,
      placeId: PlaceId.Downtown,
      startTime: Date.now(),
    },
    energy: 5,
    energyMax: 5,
    experience: 0,
    level: 1,
    money: 0,
    notifications: [],
    terrainAdaptation: null,
  };
}
