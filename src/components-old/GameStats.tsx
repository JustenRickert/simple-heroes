import { Box, Button, Text } from "@mantine/core";
import { useAtomValue } from "jotai";

import { $Points, setGameState } from "../state/index.ts";
import { GameStateReducer } from "../types-old.ts";

function addPoints(points: number): GameStateReducer {
  return (state) => {
    return {
      ...state,
      points: state.points + points,
      stats: {
        ...state.stats,
        totalPointsCollected: state.stats.totalPointsCollected + points,
      },
    };
  };
}

export function GameStats() {
  const points = useAtomValue($Points);
  return (
    <Box p="sm">
      <Text>
        {points} points{" "}
        <Button size="compact-sm" onClick={() => setGameState(addPoints(1))}>
          +
        </Button>
      </Text>
    </Box>
  );
}
