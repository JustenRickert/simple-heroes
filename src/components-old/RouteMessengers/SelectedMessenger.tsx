import { Button, Stack, Table, Text, Title } from "@mantine/core";
import { useAtomValue } from "jotai";

import { $Messenger, $Ui, setGameState } from "../../state/index.ts";
import { levelUpExperienceCost } from "../../state/messenger.ts";
import { levelUpMessenger } from "../../state/reducers/level-up-messenger.ts";
import { MessengerUpgradeType, MessengerId } from "../../types-old.ts";
import { MessengerActivity } from "../MessengerActivity.tsx";

function MessengerLeveling({ id }: { id: MessengerId }) {
  const messenger = useAtomValue($Messenger(id));
  const cost = levelUpExperienceCost(messenger);
  const upgradeKeys = Object.values(MessengerUpgradeType);
  return (
    <Stack>
      <Text>By attribute</Text>
      <Table w={150} mx="1em" variant="vertical" layout="fixed" withTableBorder>
        <Table.Tbody>
          {upgradeKeys.map((key) => (
            <Table.Tr key={key}>
              <Table.Th w={100}>{key}</Table.Th>
              <Table.Td>{messenger.upgrades[key].level}</Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>

      <Button
        type="button"
        disabled={cost > messenger.experience}
        onClick={() => setGameState(levelUpMessenger(id))}
      >
        Level up{" "}
        <Text pl="xs" size="xs">
          ({levelUpExperienceCost(messenger)} exp)
        </Text>
      </Button>
    </Stack>
  );
}

export function SelectedMessenger() {
  const ui = useAtomValue($Ui);
  const messenger = useAtomValue($Messenger(ui.selectedMessengerId));
  return (
    <>
      <Title order={3}>
        {messenger.id.slice(10)} (level {messenger.level})
      </Title>
      <Text size="md">{messenger.location}</Text>
      <Text size="sm">{messenger.experience}xp</Text>

      <Title mt="md" order={4}>
        Activity
      </Title>
      <MessengerActivity id={ui.selectedMessengerId} />

      <Title mt="md" order={4}>
        Level
      </Title>
      <MessengerLeveling id={ui.selectedMessengerId} />
    </>
  );
}
