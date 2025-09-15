import {
  Hero,
  HeroAutomationType,
  HeroId,
  HeroTransientType,
} from "../types.ts";
import { mapRecord } from "../util/map-record.ts";
import { uniqueId } from "../util/unique-id.ts";
import { CONFIG_BATTLES } from "./config-battles.ts";

export function makeHero(): Hero {
  const id: HeroId = `hero-${uniqueId()}`;
  return {
    id,
    transient: { type: HeroTransientType.Nothing, startTime: Date.now() },
    experience: 0,
    level: 1,
    // mutations: mapRecord(() => false, CONFIG_MESSENGER_MUTATIONS),
    automation: { type: HeroAutomationType.None },
    battles: mapRecord(
      (config) => ({
        id: config.id,
        count: 0,
        wins: 0,
      }),
      CONFIG_BATTLES
    ),
    notifications: [],
  };
}
