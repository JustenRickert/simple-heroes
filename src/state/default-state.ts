import { CONFIG_PLACE_LIST } from "../places/config.ts";
import { CONFIG_PLAYER_UPGRADES } from "../player/config.ts";
import {
  GameState,
  MessengerPanelType,
  Place,
  PlaceId,
  Route,
} from "../types.ts";
import { makeRecord } from "../util/make-record.ts";
import { mapRecord } from "../util/map-record.ts";

export function makeDefaultState(): GameState {
  return {
    money: 0,
    stats: {
      money_alltime: 0,
    },
    upgrades: mapRecord(() => false, CONFIG_PLAYER_UPGRADES),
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
