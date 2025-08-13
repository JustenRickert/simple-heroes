import { ConfigActivityRace } from "../../places/config.ts";
import { Messenger } from "../../types-old.ts";
import { logistic } from "../../util/logistic.ts";

const SCALE = 0.4;
const MIDPOINT = Math.log(3) / SCALE;

export function raceWinChance(
  messenger: Messenger,
  config: ConfigActivityRace
) {
  const level = messenger.level - config.level;
  return logistic(MIDPOINT, SCALE, level);
}
