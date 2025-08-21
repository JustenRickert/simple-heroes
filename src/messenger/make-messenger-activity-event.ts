import {
  GameState,
  MessengerActivityEvent,
  MessengerActivityType,
  MessengerId,
} from "../types.ts";
import { randomFloat } from "../util/random-float.ts";
import { ConfigMessengerEvent } from "./config.ts";

export function makeMessengerActivityEvent(
  messengerId: MessengerId,
  config: ConfigMessengerEvent,
  state: GameState
): MessengerActivityEvent {
  const messenger = state.messengers[messengerId];
  const duration =
    0.95 ** (messenger.level - config.level) * randomFloat(...config.duration);
  const experience = Math.ceil(
    0.9 ** (messenger.level - config.level) * randomFloat(...config.experience)
  );
  return {
    type: MessengerActivityType.Event,
    startTime: Date.now(),
    duration,
    experience,
  };
}
