import {
  activityDurationRange,
  activityMoneyRange,
} from "../../player/activity.ts";
import { GameStateReducer } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { randomInt } from "../../util/random-int.ts";

export function setActivity(): GameStateReducer {
  return (state) => {
    const [minDuration, maxDuration] = activityDurationRange(state);
    const [minMoney, maxMoney] = activityMoneyRange(state);
    return {
      ...state,
      activity: {
        startTime: Date.now(),
        duration: randomInt(minDuration, maxDuration),
        money: randomInt(minMoney, maxMoney),
      },
    };
  };
}

export function completeActivity(): GameStateReducer {
  return (state) => {
    const { activity } = state;
    invariant(activity);
    return {
      ...state,
      activity: null,
      money: state.money + activity.money,
    };
  };
}
