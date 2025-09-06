import { Hero, HeroId, HeroStateType } from "../types.ts";
import { mapRecord } from "../util/map-record.ts";
import { uniqueId } from "../util/unique-id.ts";
import { CONFIG_QUESTS } from "./config-quests.ts";

export function makeHero(): Hero {
  const id: HeroId = `hero-${uniqueId()}`;
  return {
    id,
    state: { type: HeroStateType.Nothing, startTime: Date.now() },
    experience: 0,
    level: 1,
    // mutations: mapRecord(() => false, CONFIG_MESSENGER_MUTATIONS),
    automationQuestId: "",
    quests: mapRecord(
      (config) => ({
        id: config.id,
        count: 0,
        wins: 0,
      }),
      CONFIG_QUESTS
    ),
    notifications: [],
  };
}
