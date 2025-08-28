import { useAtomValue } from "jotai";

import { $SelectedMessenger } from "../../state/index.ts";
import {
  MessengerNotification,
  MessengerNotificationType,
} from "../../types.ts";

function MessengerNotificationSwitch({
  notification,
}: {
  notification: MessengerNotification;
}) {
  switch (notification.type) {
    case MessengerNotificationType.EventResult:
      return (
        <p>
          {notification.won ? "Won" : "Finished"} {notification.configId}.
          Gained {notification.experience} experience.
        </p>
      );
    case MessengerNotificationType.FunText:
    default:
      throw new Error("not impl");
  }
}

export function CardMessengerChatWindow() {
  const messenger = useAtomValue($SelectedMessenger);
  return (
    <div className="card">
      {messenger.notifications.map((notification) => (
        <MessengerNotificationSwitch
          key={notification.id}
          notification={notification}
        />
      ))}
    </div>
  );
}
