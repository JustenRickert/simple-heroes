import {
  Anchor,
  Breadcrumbs,
  Card,
  Flex,
  Table,
  Text,
  Title,
  Button,
} from "@mantine/core";
import { useAtomValue } from "jotai";

import {
  $ManifestsList,
  $Messenger,
  $Ui,
  setGameState,
} from "../state/index.ts";
import { levelUpExperienceCost } from "../state/messenger.ts";
import { levelUpMessenger } from "../state/reducers/messenger-leveling.ts";
import { setSelectedMessengerId } from "../state/reducers/route.ts";
import { type MessengerId, type MessengerUpgrades, Page } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { MessengerActivity } from "./MessengerActivity.tsx";
import { MessengerList } from "./MessengerList.tsx";

function Breadcrumb() {
  const items = [
    {
      title: "Messengers",
      onClick: () => setGameState(setSelectedMessengerId("")),
    },
  ].map((item) => (
    <Anchor key={item.title} onClick={item.onClick}>
      {item.title}
    </Anchor>
  ));
  return <Breadcrumbs>{items}</Breadcrumbs>;
}

function MessengerLeveling({ id }: { id: MessengerId }) {
  const messenger = useAtomValue($Messenger(id));
  const cost = levelUpExperienceCost(messenger);
  const upgradeKeys: (keyof MessengerUpgrades)[] = [
    "culture",
    "points",
    "sprinting",
    "punching",
    "descending",
    "climbing",
  ];
  return (
    <Flex direction="row">
      <Table
        flex={1}
        mx="1em"
        variant="vertical"
        layout="fixed"
        withTableBorder
      >
        <Table.Tbody>
          {upgradeKeys.map((key) => (
            <Table.Tr>
              <Table.Th w={100}>{key}</Table.Th>
              <Table.Td>{messenger.upgrades[key].level}</Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>

      <Flex direction="column" flex={3} align="flex-start" mx="1em">
        <Text>{levelUpExperienceCost(messenger)}xp</Text>
        <Button
          type="button"
          disabled={cost > messenger.experience}
          onClick={() => setGameState(levelUpMessenger(id))}
        >
          random upgrade
        </Button>
      </Flex>
    </Flex>
  );
}

function SelectedMessenger({ id }: { id: MessengerId }) {
  const messenger = useAtomValue($Messenger(id));
  return (
    <Card m="1em" p="2em" shadow="sm" padding="lg" radius="sm" withBorder>
      <Card.Section>
        <Title order={3}>
          {messenger.id} (level {messenger.level})
        </Title>
        <Text size="md">{messenger.location}</Text>
        <Text size="sm">{messenger.experience}xp</Text>
      </Card.Section>

      <Card.Section>
        <Title order={4}>Activity</Title>
        <MessengerActivity id={id} />
      </Card.Section>

      <Card.Section>
        <Title order={4}>Level</Title>
        <MessengerLeveling id={id} />
      </Card.Section>
    </Card>
  );
}

export function MessengersRoute() {
  const ui = useAtomValue($Ui);
  invariant(ui.page === Page.Messengers);
  if (ui.selectedMessengerId) {
    return (
      <>
        <Breadcrumb />
        <SelectedMessenger id={ui.selectedMessengerId} />
      </>
    );
  }
  return <MessengerList />;
}
