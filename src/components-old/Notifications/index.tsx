import { Notification } from "@mantine/core";
import { useAtomValue } from "jotai";
import { useRef, useState } from "react";

import { $Notifications, setGameState } from "../../state/index.ts";
import { removeNotification } from "../../state/reducers/notification.ts";
import { GameNotification } from "../../types-old.ts";

import "./notifications.css";

// TODO
// enum NotificationItemState {
//   Appearing,
//   Displaying,
//   Disappearing,
// }

export function NotificationItem({
  notification,
}: {
  notification: GameNotification;
}) {
  const ref = useRef<HTMLDivElement>(null);
  //   const [state, setState] = useState(NotificationItemState.Appearing);

  //   useLayoutEffect(() => {
  //     invariant(ref.current && ref.current.parentElement);
  //     console.log(ref.current.style.translate);
  //     const parentWidth = ref.current.parentElement.clientWidth;
  //     ref.current.style.transition = "translate 500ms";
  //     ref.current.style.translate = `${parentWidth}px 0px`;
  //   }, [notification]);

  //   useEffect(() => {
  //     invariant(ref.current);
  //     switch (state) {
  //       case NotificationItemState.Appearing:
  //         setTimeout(() => {
  //           ref.current!.style.translate = `0px 0px`;
  //           setState(NotificationItemState.Displaying);
  //         }, 1500);
  //         break;
  //       case NotificationItemState.Displaying:
  //         break;
  //       case NotificationItemState.Disappearing:
  //         break;
  //     }
  //   }, [state]);

  return (
    <Notification
      ref={ref}
      //   style={{
      //     translate: "300px 0px",
      //   }}
      className="notification-item"
      onClose={() => setGameState(removeNotification(notification.id))}
    >
      {notification.message}
    </Notification>
  );
}

export function Notifications() {
  const notifications = useAtomValue($Notifications);
  //   const [displayedIds, setDisplayedIds] = useState([]);

  //   useEffect(() => {
  //     notifications$
  //   }, []);

  return (
    <div className="notifications-area">
      {notifications.map((notification) => (
        <NotificationItem key={notification.id} notification={notification} />
      ))}
    </div>
  );
}
