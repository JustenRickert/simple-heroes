import {
  GameStateReducer,
  MessengerId,
  MessengerStateType,
} from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";

export function setMessengerStateDead(
  messengerId: MessengerId
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    invariant(messenger.state.type === MessengerStateType.Event);
    messenger.state = {
      type: MessengerStateType.Dead,
      configId: messenger.state.configId,
    };
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}

export function setMessengerStateNothing(
  messengerId: MessengerId
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    messenger.state = {
      type: MessengerStateType.Nothing,
      startTime: Date.now(),
    };
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}

export function setMessengerStateWorking(): GameStateReducer {
  return (state) => {
    return {
      ...state,
    };
  };
}
