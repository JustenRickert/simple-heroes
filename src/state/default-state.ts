import { CONFIG_PLACE_LIST } from "../places/config.ts";
import { GameState, RouteId } from "../types.ts";
import { makeRecord } from "../util/make-record.ts";
import { makeMessenger } from "./messenger/make.ts";

export function makeDefaultState(): GameState {
  const messengers = [makeMessenger()];
  const places = CONFIG_PLACE_LIST.map((config) => ({
    id: config.id,
  }));
  return {
    ui: {
      routeId: RouteId.Messengers,
      selectedMessengerId: messengers[0].id,
      selectedPlaceId: places[0].id,
    },
    messengers: makeRecord(messengers),
    places: makeRecord(places),
  };
}
