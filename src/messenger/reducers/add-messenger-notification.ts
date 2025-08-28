import { DistributiveOmit } from "../../util-types.ts";
import {
  GameStateReducer,
  MessengerId,
  MessengerNotification,
} from "../../types.ts";
import { setById } from "../../util/set-by-id.ts";
import { uniqueId } from "../../util/unique-id.ts";

const NOTIFICATION_MAX_COUNT = 25;

export function addMessengerNotification(
  messengerId: MessengerId,
  notification: DistributiveOmit<MessengerNotification, "id">
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    messenger.notifications = [
      ...messenger.notifications,
      {
        id: uniqueId(),
        ...notification,
      },
    ].slice(-NOTIFICATION_MAX_COUNT);

    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}
