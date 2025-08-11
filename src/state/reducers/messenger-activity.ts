import {
  CONFIG_PLACES,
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
  MessengerNotificationType,
} from "../../types.ts";
import { chance } from "../../util/chance.ts";
import { clamp } from "../../util/clamp.ts";
import { deviationInt } from "../../util/deviation-int.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { uniqueId } from "../../util/unique-id.ts";
import { updateById } from "../../util/update-by-id.ts";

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

export function completeMessengerActivityRace(
  messengerId: MessengerId
): GameStateReducer {
  const EXP_BASE = 8;
  const EXP_RATE = 0.12;

  const now = Date.now();

  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    const { activity } = messenger;
    invariant(activity.type === ActivityType.Race);
    const config = CONFIG_PLACES[activity.placeId].activities[activity.name];
    invariant(config, "config needs to be findable!", {
      config,
      activity,
    });
    invariant(config.type === ActivityType.Race);
    const experience = deviationInt(
      EXP_BASE * (1 + EXP_RATE) ** (config.level - messenger.level),
      0.1
    );

    // TODO configured win chance?
    const won = chance(0.1);
    if (won) {
      messenger.activity = {
        type: ActivityType.Rest,
        /**
         * If won, new `placeId` is the result location of the race
         */
        placeId: config.placeIdTo,
        startTime: now,
      };
      messenger.experience += experience;
      messenger.notifications = [
        ...messenger.notifications,
        {
          id: uniqueId(),
          type: MessengerNotificationType.RaceResult,
          activityName: config.name,
          placeId: config.placeId,
          timestamp: now,
          won: true,
        },
      ];
      return {
        ...state,
        messengers: setById(messenger, state.messengers),
        places: updateById(
          config.placeIdTo,
          (place) => ({
            ...place,
            unlocked: true,
          }),
          state.places
        ),
      };
    }

    messenger.activity = {
      type: ActivityType.Rest,
      placeId: config.placeId,
      startTime: Date.now(),
    };
    messenger.experience += Math.ceil((1 / 10) * experience);
    messenger.notifications = [
      ...messenger.notifications,
      {
        id: uniqueId(),
        type: MessengerNotificationType.RaceResult,
        activityName: config.name,
        placeId: config.placeId,
        timestamp: now,
        won: false,
      },
    ];
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}

export function completeMessengerActivityJob(
  messengerId: MessengerId
): GameStateReducer {
  const MONEY_BASE = 5;
  const MONEY_RATE = 0.1;
  const EXP_BASE = 3;
  const EXP_RATE = 0.08;

  return (state) => {
    const messenger = state.messengers[messengerId];
    const { activity } = messenger;
    invariant(activity.type === ActivityType.Job);
    const config = CONFIG_PLACES[activity.placeId].activities[activity.name];
    invariant(config, "config needs to be findable!", {
      config,
      activity,
    });
    const nextActivity: ActivityRest = {
      type: ActivityType.Rest,
      placeId: activity.placeId,
      startTime: Date.now(),
    };
    const money = deviationInt(
      MONEY_BASE * (1 + MONEY_RATE) ** (config.level - 1),
      0.1
    );
    const experience = deviationInt(
      EXP_BASE * (1 + EXP_RATE) ** (config.level - messenger.level),
      0.1
    );
    return {
      ...state,
      messengers: setById(
        {
          ...messenger,
          money: messenger.money + money,
          experience: messenger.experience + experience,
          activity: nextActivity,
        },
        state.messengers
      ),
    };
  };
}

export function completeMessengerActivityTravel(
  messengerId: MessengerId
): GameStateReducer {
  return (state) => {
    const messenger = state.messengers[messengerId];
    invariant(messenger.activity.type === ActivityType.Travel);
    const config =
      CONFIG_PLACES[messenger.activity.placeIdTo].activities[
        messenger.activity.activityName
      ];
    invariant(config, "Activity must be found");
    switch (config.type) {
      case ActivityType.Job:
        return setMessengerActivityJob(messengerId, config, state);
      case ActivityType.Race:
        return setMessengerActivityRace(messengerId, config, state);
    }
  };
}
