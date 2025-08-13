import { identity } from "rxjs";

import { GameStateReducer } from "../../types-old.ts";

export function incrementMoney(money: number): GameStateReducer {
  if (money === 0) return identity;
  return (state) => {
    return {
      ...state,
      money: state.money + money,
    };
  };
}
