export type GameState = {
  money: number;
  moneyActivity: {
    lastTimestamp: number;
  };
};

export type GameStateReducer = (state: GameState) => GameState;
