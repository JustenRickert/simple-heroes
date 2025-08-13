import { Box, Button, Flex, NavLink, Stack, Text } from "@mantine/core";
import { useAtomValue } from "jotai";

import { buyCheckpointCost } from "../../state/checkpoint.ts";
import {
  $CheckpointList,
  $State,
  $Ui,
  setGameState,
} from "../../state/index.ts";
import { addNextCheckpoint } from "../../state/reducers/add-checkpoint.ts";
import { setSelectedCheckpointId } from "../../state/reducers/route.ts";
import { Checkpoint } from "../../types-old.ts";
import { SelectedCheckpoint } from "./SelectedCheckpoint.tsx";

function CheckpointLink({ checkpoint }: { checkpoint: Checkpoint }) {
  const ui = useAtomValue($Ui);
  return (
    <NavLink
      onClick={() => setGameState(setSelectedCheckpointId(checkpoint.id))}
      label={checkpoint.id}
      active={checkpoint.id === ui.selectedCheckpointId}
    />
  );
}

function BuyAnotherCheckpointButton() {
  const state = useAtomValue($State);
  const cost = buyCheckpointCost(state);
  const disabled = state.points < cost;
  return (
    <Button
      disabled={disabled}
      rightSection={<Text size="xs">({cost})</Text>}
      onClick={() => setGameState(addNextCheckpoint())}
    >
      Buy another
    </Button>
  );
}

export function RouteCheckpoints() {
  const checkpoints = useAtomValue($CheckpointList);
  return (
    <Flex direction="row" h="100%" w="100%">
      <Stack
        style={{
          borderInlineEnd: "1px solid var(--mantine-color-gray-3)",
        }}
      >
        {checkpoints
          .filter((checkpoint) => checkpoint.unlocked)
          .map((checkpoint) => (
            <CheckpointLink key={checkpoint.id} checkpoint={checkpoint} />
          ))}
        <BuyAnotherCheckpointButton />
      </Stack>

      <Box>
        <SelectedCheckpoint />
      </Box>
    </Flex>
  );
}
