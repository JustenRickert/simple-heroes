import { ConfigActivityJob } from "../../places/config.ts";
import {
  ActivityRest,
  ActivityType,
  GameStateReducer,
  MessengerId,
} from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { updateById } from "../../util/update-by-id.ts";
import { CONFIG_PLACES } from "../../places/config.ts";
import { deviationInt } from "../../util/deviation-int.ts";

export function setMessengerActivityJob(
  messengerId: MessengerId,
  config: ConfigActivityJob
): GameStateReducer {
  return (state) => {
    return {
      ...state,
      messengers: updateById(
        messengerId,
        (messenger) => ({
          ...messenger,
          activity: {
            name: config.name,
            type: ActivityType.Job,
            placeId: config.placeId,
            startTime: Date.now(),
          },
        }),
        state.messengers
      ),
    };
  };
}

const MONEY_BASE = 5;
const MONEY_RATE = 0.1;

const EXP_BASE = 3;
const EXP_RATE = 0.08;

export function completeMessengerActivityJob(
  messengerId: MessengerId
): GameStateReducer {
  return (state) => {
    const messenger = state.messengers[messengerId];
    const { activity } = messenger;
    invariant(activity.type === ActivityType.Job);
    const config = CONFIG_PLACES[activity.placeId].activities.find(
      (config) => config.name === activity.name
    );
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
    console.log({
      money,
      experience,
      levelDiff: config.level - messenger.level,
      xpNoDeviation:
        EXP_BASE * (1 + EXP_RATE) ** (config.level - messenger.level),
    });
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
