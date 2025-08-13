import { GameStateReducer, GameNotification } from "../../types-old.ts";

export function addNotification(
  ...notifications: GameNotification[]
): GameStateReducer {
  return (state) => {
    return {
      ...state,
      notifications: [...state.notifications, ...notifications].slice(-5),
    };
  };
}

export function removeNotification(
  ...notificationIds: number[]
): GameStateReducer {
  return (state) => {
    console.log({
      notificationIds,
      before: state.notifications,
      after: state.notifications.filter((n) => !notificationIds.includes(n.id)),
    });
    return {
      ...state,
      notifications: state.notifications.filter(
        (n) => !notificationIds.includes(n.id)
      ),
    };
  };
}
