import { GameStateReducer, HeroStateType, HeroId } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { mergeRight } from "../../util/merge-right.ts";
import { randomInt } from "../../util/random-int.ts";
import { setById } from "../../util/set-by-id.ts";
import {
  makeMessengerStateWork,
  MESSENGER_ACTIVITY_DURATION_MAX,
} from "../make-messenger-state-work.ts";
import { makeHero } from "../make-hero.ts";
import { messengerNextCost } from "../next-cost.ts";

export function buyMessenger(): GameStateReducer {
  return (state) => {
    const cost = messengerNextCost(state);
    const money = state.gold - cost;
    invariant(money >= 0);
    const messenger = makeHero();
    return {
      ...state,
      ui: mergeRight(state.ui, { selectedMessengerId: messenger.id }),
      gold: money,
      heroes: setById(messenger, state.heroes),
    };
  };
}

export function completeWork(messengerId: HeroId): GameStateReducer {
  // TODO more dynamic money amount
  const MONEY_LOW = 3;
  const MONEY_HIGH = 7;

  return (state) => {
    const messenger = { ...state.heroes[messengerId] };
    invariant(messenger.state.type === HeroStateType.Work);
    const since = Date.now() - messenger.state.startTime;
    const steps = Math.max(
      1,
      Math.floor(since / MESSENGER_ACTIVITY_DURATION_MAX)
    );
    const money = randomInt(steps * MONEY_LOW, steps * MONEY_HIGH);
    messenger.state = {
      type: HeroStateType.Nothing,
      startTime: Date.now(),
    };
    return {
      ...state,
      gold: state.gold + money,
      stats: {
        ...state.stats,
        gold_alltime: state.stats.gold_alltime + money,
      },
      heroes: setById(messenger, state.heroes),
    };
  };
}
