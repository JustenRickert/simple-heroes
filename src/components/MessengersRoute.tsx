import { Box, Button, Flex, NavLink, Stack, Text } from "@mantine/core";
import { useAtomValue } from "jotai";

import { $MessengerIds, $State, $Ui, setGameState } from "../state/index.ts";
import { buyAnotherMessengerCost } from "../state/messenger.ts";
import { addRandomMessenger } from "../state/reducers/add-messenger.ts";
import { setSelectedMessengerId } from "../state/reducers/route.ts";
import { type MessengerId, Page } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { SelectedMessenger } from "./SelectedMessenger.tsx";

function MessengerLink({ id }: { id: MessengerId }) {
  const ui = useAtomValue($Ui);
  return (
    <NavLink
      onClick={() => setGameState(setSelectedMessengerId(id))}
      label={id.slice(10)}
      active={id === ui.selectedMessengerId}
    />
  );
}

function BuyAnotherMessengerButton() {
  const state = useAtomValue($State);
  const cost = buyAnotherMessengerCost(state);
  const disabled = cost > state.points;
  return (
    <Button
      disabled={disabled}
      rightSection={<Text size="xs">({cost})</Text>}
      onClick={() => setGameState(addRandomMessenger())}
    >
      Buy another
    </Button>
  );
}

export function MessengersRoute() {
  const ui = useAtomValue($Ui);
  invariant(ui.page === Page.Messengers, {
    ui,
  });
  const messengerIds = useAtomValue($MessengerIds);

  return (
    <Flex direction="row" h="100%">
      <Stack
        style={{
          borderInlineEnd: "1px solid var(--mantine-color-gray-3)",
        }}
      >
        {messengerIds.map((id) => (
          <MessengerLink id={id} key={id} />
        ))}
        <BuyAnotherMessengerButton />
      </Stack>

      <Box mx="1em">
        <SelectedMessenger id={ui.selectedMessengerId} />
      </Box>
    </Flex>
  );
}
