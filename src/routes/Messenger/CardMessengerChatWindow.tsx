import { useAtomValue } from "jotai";

import { $MessengerNotifications } from "../../state/game-notification.ts";
import { $SelectedMessenger } from "../../state/index.ts";

export function CardMessengerChatWindow() {
  const messenger = useAtomValue($SelectedMessenger);
  const notifications = useAtomValue($MessengerNotifications(messenger.id));
  return (
    <div className="card">
      {notifications.map((n) => (
        <p>
          {n.won ? "won" : ""} {n.configId} {n.experience}exp
        </p>
      ))}
    </div>
  );
}
