import { CONFIG_BATTLES } from "../hero/config-battles.ts";
import { Quest } from "../types.ts";

export function questRepresentativeLevel(quest: Quest) {
  return Math.round(
    Math.sqrt(
      quest.battles.reduce((s, b) => {
        const config = CONFIG_BATTLES[b.configId];
        return s + config.level ** 2;
      }, 0)
    )
  );
}
