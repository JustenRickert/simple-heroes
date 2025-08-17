import { CONFIG_PLACE_LIST } from "../places/config.ts";
import {
  GameState,
  MessengerPanelType,
  Place,
  PlaceId,
  Route,
} from "../types.ts";
import { makeRecord } from "../util/make-record.ts";

export function makeDefaultState(): GameState {
  return {
    money: 0,
    activity: null,
    messengers: {},
    places: makeRecord<PlaceId, Place>(
      CONFIG_PLACE_LIST.map((config) => ({
        id: config.id,
        unlocked: config.id === PlaceId.Downtown,
      }))
    ),
    ui: {
      route: Route.Activities,
      selectedMessengerId: "",
      selectedMessengerPanel: MessengerPanelType.Places,
      selectedPlaceId: PlaceId.Downtown,
    },
  };
}
