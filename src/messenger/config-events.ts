import { makeRecord } from "../util/make-record.ts";

export enum ConfigMessengerEventId {
  NeighborhoodAlleycat = "Neighborhood Alleycat",
  UptownAlleycat = "Uptown Alleycat",
  DowntownAlleycat = "Downtown Alleycat",
  SuburbanGravelGrinder = "Suburban Gravel Grinder",
}

export type ConfigMessengerEvent = {
  id: ConfigMessengerEventId;
  level: number;
  experience: [number, number];
  duration: [number, number];
  unlockedByWinning?: ConfigMessengerEventId[];
};

const MIN = 60e3;

export const CONFIG_MESSENGER_EVENT_LIST: ConfigMessengerEvent[] = [
  {
    id: ConfigMessengerEventId.NeighborhoodAlleycat,
    level: 1,
    experience: [5, 15],
    duration: [30e3, 60e3],
  },
  {
    id: ConfigMessengerEventId.UptownAlleycat,
    level: 5,
    experience: [15, 30],
    duration: [MIN, 1.5 * MIN],
    unlockedByWinning: [ConfigMessengerEventId.NeighborhoodAlleycat],
  },
  {
    id: ConfigMessengerEventId.DowntownAlleycat,
    level: 10,
    experience: [45, 65],
    duration: [2 * MIN, 3 * MIN],
    unlockedByWinning: [ConfigMessengerEventId.UptownAlleycat],
  },
  {
    id: ConfigMessengerEventId.SuburbanGravelGrinder,
    level: 15,
    experience: [60, 85],
    duration: [3 * MIN, 5 * MIN],
    unlockedByWinning: [ConfigMessengerEventId.DowntownAlleycat],
  },
];

export const CONFIG_MESSENGER_EVENTS = makeRecord<
  ConfigMessengerEventId,
  ConfigMessengerEvent
>(CONFIG_MESSENGER_EVENT_LIST);
