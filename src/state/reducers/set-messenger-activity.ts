import {
  ConfigActivity,
  ConfigActivityJob,
  ConfigActivityRace,
} from "../../places/config.ts";
import {
  ActivityRace,
  ActivityRest,
  ActivityTravel,
  ActivityType,
  GameState,
  GameStateReducer,
  MessengerId,
} from "../../types-old.ts";
import { clamp } from "../../util/clamp.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";

export function incrementMessengerActivityRest(
  messengerId: MessengerId
): GameStateReducer {
  return (state) => {
    const messenger = state.messengers[messengerId];
    invariant(messenger.activity.type === ActivityType.Rest);
    const energy = clamp(messenger.energy + 1, 0, messenger.energyMax);
    const activity: ActivityRest = {
      ...messenger.activity,
      startTime: Date.now(),
    };
    return {
      ...state,
      messengers: setById(
        {
          ...messenger,
          energy,
          activity,
        },
        state.messengers
      ),
    };
  };
}

export function setMessengerActivityJob(
  messengerId: MessengerId,
  config: ConfigActivityJob,
  state: GameState
): GameState {
  const messenger = { ...state.messengers[messengerId] };
  invariant(
    (messenger.activity.type === ActivityType.Rest &&
      messenger.activity.placeId === config.placeId) ||
      (messenger.activity.type === ActivityType.Travel &&
        messenger.activity.placeIdTo === config.placeId),
    "Have to be in the correct place for the activity"
  );
  invariant(messenger.energy - config.energy >= 0, "Can't go negative energy");
  messenger.energy -= config.energy;
  messenger.activity = {
    name: config.name,
    type: ActivityType.Job,
    placeId: config.placeId,
    startTime: Date.now(),
  };
  return {
    ...state,
    messengers: setById(messenger, state.messengers),
  };
}

export function setMessengerActivityRace(
  messengerId: MessengerId,
  config: ConfigActivityRace,
  state: GameState
): GameState {
  const messenger = state.messengers[messengerId];
  const energy = messenger.energy - config.energy;
  invariant(energy >= 0, "Can't go negative energy");
  const activity: ActivityRace = {
    name: config.name,
    type: ActivityType.Race,
    placeId: config.placeId,
    startTime: Date.now(),
  };
  return {
    ...state,
    messengers: setById(
      {
        ...messenger,
        energy,
        activity,
      },
      state.messengers
    ),
  };
}

// TODO do we want a `setMessengerActivityTravel`? Or will this `*For` be
// sufficient?
export function setMessengerActivityTravelFor(
  messengerId: MessengerId,
  config: ConfigActivity,
  state: GameState
): GameState {
  const messenger = state.messengers[messengerId];
  const activity: ActivityTravel = {
    type: ActivityType.Travel,
    startTime: Date.now(),
    placeId: messenger.activity.placeId,
    placeIdTo: config.placeId,
    activityName: config.name,
  };
  return {
    ...state,
    messengers: setById(
      {
        ...messenger,
        activity,
      },
      state.messengers
    ),
  };
}

export function setMessengerActivity(
  messengerId: MessengerId,
  config: ConfigActivity
): GameStateReducer {
  return (state) => {
    const messenger = state.messengers[messengerId];
    if (config.placeId !== messenger.activity.placeId) {
      return setMessengerActivityTravelFor(messengerId, config, state);
    }
    switch (config.type) {
      case ActivityType.Job:
        return setMessengerActivityJob(messengerId, config, state);
      case ActivityType.Race:
        return setMessengerActivityRace(messengerId, config, state);
    }
    throw new Error("not impl");
  };
}
