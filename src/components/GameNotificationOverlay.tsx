import "./GameNotificationOverlay.css";

import { useEffect, useRef, useState } from "react";

import {
  GameNotificationPlayer,
  GameNotificationPlayerAchievement,
  GameNotificationType,
  getGameNotificationPlayerStream,
} from "../state/game-notification.ts";
import { invariant } from "../util/invariant.ts";
import { CONFIG_ACHIEVEMENTS } from "../achievements/config.ts";
import { range } from "../util/range.ts";
import { setGameState } from "../state/index.ts";
import { updateUi } from "../state/reducers/update-ui.ts";
import { Route } from "../types.ts";

const MAX_NOTIFICATIONS = 5;

type NotificationItemState =
  | {
      hidden: true;
    }
  | {
      hidden: false;
      position: number;
    };

function NotificationItemAchievement({
  notification,
}: {
  notification: GameNotificationPlayerAchievement;
}) {
  const config = CONFIG_ACHIEVEMENTS[notification.achievementId];
  return (
    <div className="achievement">
      <h4>Achievement!</h4>
      <p className="subtitle">
        <a
          onClick={() => setGameState(updateUi({ route: Route.Achievements }))}
        >
          {notification.achievementId}
        </a>
      </p>
      <p>{config.flavortext}</p>
    </div>
  );
}

function NotificationItemSwitch({
  notification,
}: {
  notification: GameNotificationPlayer;
}) {
  switch (notification.type) {
    case GameNotificationType.PlayerAchievement:
      return <NotificationItemAchievement notification={notification} />;
    case GameNotificationType.PlayerTest:
    default:
      return <p>{notification.type}</p>;
  }
}

function NotificationItem({
  notification,
  displayPosition,
  onDismiss,
}: {
  notification: GameNotificationPlayer;
  // when `undefined` it will be hidden!
  displayPosition: undefined | number;
  onDismiss: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const dismissed = useRef(false);

  const getRelevantSiblings = (el: Element, count: number): Element[] =>
    count === 0 || !el.nextElementSibling
      ? []
      : [
          el.nextElementSibling,
          ...getRelevantSiblings(el.nextElementSibling, count - 1),
        ];

  useEffect(() => {
    const el = ref.current;
    invariant(el);
    if (dismissed.current) return;
    if (!displayPosition) return;
    setTimeout(() => {
      const siblings = getRelevantSiblings(el, displayPosition - 1);
      const siblingsHeight = siblings.reduce(
        (height, el) => height + el.clientHeight,
        0
      );
      console.log("running?");
      const dx = "calc(-100% - 8px)";
      const dy = `calc(${8 * (displayPosition - 1)}px + ${siblingsHeight}px)`;
      el.style.transform = `translate(${dx}, ${dy})`;
    }, 10);
  }, [displayPosition]);

  const handleDismiss = () => {
    dismissed.current = true;
    invariant(ref.current);
    if (!displayPosition) return;
    const dyResult = /translate\(.*, ?(.*)\)/.exec(ref.current.style.transform);
    invariant(dyResult);
    const dx = "calc(0% + 8px)";
    const dy = dyResult[1];
    // const dy = `calc(${8 * (displayPosition - 1)}px + ${100 * (displayPosition - 1) + "%"})`;
    ref.current.style.transform = `translate(${dx}, ${dy})`;
    setTimeout(onDismiss, 750);
  };

  return (
    <div
      ref={ref}
      style={{
        transform: `translate(25%, 0)`, // keep it to the right a bit to hide the box shadow
      }}
      className="card notification-item"
      onClick={handleDismiss}
    >
      <NotificationItemSwitch notification={notification} />
    </div>
  );
}

type Item = {
  notification: GameNotificationPlayer;
  displayPosition: undefined | number;
};

const updateDisplayPositions = (items: Item[]) => {
  return items.map((item, i) => ({
    ...item,
    displayPosition:
      i < MAX_NOTIFICATIONS
        ? Math.min(MAX_NOTIFICATIONS - i, items.length - i)
        : undefined,
  }));
};

export function GameNotificationOverlay() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    const sub = getGameNotificationPlayerStream().subscribe((notification) => {
      console.log(notification);
      setItems((items) =>
        updateDisplayPositions(
          items.concat({
            notification,
            displayPosition: undefined,
          })
        )
      );
    });

    return () => {
      sub.unsubscribe();
    };
  }, []);

  const handleDismiss = (item: Item) => {
    setItems((items) =>
      updateDisplayPositions(
        items.filter((it) => item.notification.id !== it.notification.id)
      )
    );
  };

  return (
    <div className="game-notification-overlay">
      {items.length > MAX_NOTIFICATIONS && (
        <div className="card more-notifications-indicator">
          <span>+</span>
        </div>
      )}
      {items.map((item) => (
        <NotificationItem
          key={item.notification.id}
          notification={item.notification}
          displayPosition={item.displayPosition}
          onDismiss={() => handleDismiss(item)}
        />
      ))}
    </div>
  );
}
