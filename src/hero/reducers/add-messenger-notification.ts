import { DistributiveOmit } from "../../util-types.ts";
import {
  GameStateReducer,
  HeroId,
  MessengerNotification,
} from "../../types.ts";
import { setById } from "../../util/set-by-id.ts";
import { uniqueId } from "../../util/unique-id.ts";

const NOTIFICATION_MAX_COUNT = 25;

export function addMessengerNotification(
  messengerId: HeroId,
  notification: DistributiveOmit<MessengerNotification, "id">
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.heroes[messengerId] };
    messenger.notifications = [
      ...messenger.notifications,
      {
        id: uniqueId(),
        ...notification,
      },
    ].slice(-NOTIFICATION_MAX_COUNT);

    return {
      ...state,
      heroes: setById(messenger, state.heroes),
    };
  };
}
