import { atom } from "jotai";
import { atomFamily } from "jotai/utils";
import { filter, ReplaySubject, Subject } from "rxjs";

import { ConfigAchievementId } from "../achievements/config.ts";
import { ConfigMessengerEventId } from "../messenger/config.ts";
import { MessengerId } from "../types.ts";
import { uniqueId } from "../util/unique-id.ts";
import { $Messengers, STORE } from "./index.ts";

export enum GameNotificationType {
  MessengerActivityEventResult = "MESSENGER_ACTIVITY_EVENT_RESULT",
  PlayerAchievement = "PLAYER_ACHIEVEMENT",
  PlayerTest = "PLAYER_TEST",
}

export type GameNotificationMessengerActivityEventResult = {
  id: number;
  type: GameNotificationType.MessengerActivityEventResult;
  configId: ConfigMessengerEventId;
  messengerId: MessengerId;
  experience: number;
  won: boolean;
};

export type GameNotificationPlayerAchievement = {
  id: number;
  type: GameNotificationType.PlayerAchievement;
  timestamp: number;
  achievementId: ConfigAchievementId;
};

export type GameNotificationPlayerTest = {
  id: number;
  type: GameNotificationType.PlayerTest;
  text: string;
};

export type GameNotificationPlayer =
  | GameNotificationPlayerTest
  | GameNotificationPlayerAchievement;

export type GameNotificationMessenger =
  GameNotificationMessengerActivityEventResult;

const NOTIFICATION_PLAYER$ = new Subject<GameNotificationPlayer>();
const NOTIFICATION_MESSENGER$ = new ReplaySubject<GameNotificationMessenger>(
  1e3
);

export function getGameNotificationPlayerStream() {
  return NOTIFICATION_PLAYER$.asObservable();
}

// deno-lint-ignore no-explicit-any
type DistributiveOmit<T, K extends keyof any> = T extends any
  ? Omit<T, K>
  : never;

export function sendGameNotificationPlayer(
  notification: DistributiveOmit<GameNotificationPlayer, "id">
) {
  return NOTIFICATION_PLAYER$.next({ ...notification, id: uniqueId() });
}

export function sendGameNotificationMessenger(
  notification: DistributiveOmit<GameNotificationMessenger, "id">
) {
  NOTIFICATION_MESSENGER$.next({ ...notification, id: uniqueId() });
}

// export const $PlayerNotifications = atom<GameNotificationPlayer[]>([]);

// $PlayerNotifications.onMount = (setAtom) => {
//   const sub = getGameNotificationStream()
//     .pipe(filter(isPlayerNotification), throttleTime(500))
//     .subscribe((n) => {
//       setAtom((ns) => ns.concat(n));
//     });
//   return () => {
//     sub.unsubscribe();
//   };
// };

export const $MessengerNotifications = atomFamily(
  (messengerId: MessengerId) => {
    const $Notifications = atom<GameNotificationMessenger[]>([]);

    $Notifications.onMount = (setAtom) => {
      const sub = NOTIFICATION_MESSENGER$.pipe(
        filter((n) => n.messengerId === messengerId)
      ).subscribe((n) => {
        setAtom((ns) => ns.concat(n));
      });
      return () => {
        sub.unsubscribe();
      };
    };

    return $Notifications;
  }
);

$MessengerNotifications.setShouldRemove(
  (_, messengerId) => !(messengerId in STORE.get($Messengers))
);
