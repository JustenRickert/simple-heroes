import { Box, Flex, NavLink, Stack, Table, Text, Title } from "@mantine/core";
import { useAtomValue } from "jotai";

import { MANIFEST_IDS_BY_CHECKPOINT } from "../../state/config-checkpoint.ts";
import {
  $ManifestListByCheckpoint,
  $SelectedCheckpoint,
  $Ui,
  setGameState,
} from "../../state/index.ts";
import { setSelectedManifestId } from "../../state/reducers/route.ts";
import { Checkpoint, ManifestId } from "../../types-old.ts";

function CheckpointManifestTable({ checkpoint }: { checkpoint: Checkpoint }) {
  const manifests = useAtomValue($ManifestListByCheckpoint(checkpoint.id));

  const tableHead = (
    <Table.Thead>
      <Table.Tr>
        <Table.Td />
        <Table.Td>Completed</Table.Td>
        <Table.Td>%</Table.Td>
      </Table.Tr>
    </Table.Thead>
  );

  const tableBody = (
    <Table.Tbody>
      {manifests.map((manifest) => {
        const successRate =
          manifest.stats.timesFailed + manifest.stats.timesSucceeded === 0
            ? 0
            : 100 *
              (manifest.stats.timesSucceeded /
                (manifest.stats.timesFailed + manifest.stats.timesSucceeded));

        console.log(manifest, {
          successRate,
          total: manifest.stats.timesFailed + manifest.stats.timesSucceeded,
        });

        return (
          <Table.Tr>
            <Table.Td>{manifest.id}</Table.Td>
            <Table.Td>{manifest.stats.timesSucceeded}</Table.Td>
            <Table.Td>{successRate.toFixed(0)}</Table.Td>
          </Table.Tr>
        );
      })}
    </Table.Tbody>
  );

  return (
    <Table>
      {tableHead}
      {tableBody}
    </Table>
  );
}

function ManifestLink({ id }: { id: ManifestId }) {
  const ui = useAtomValue($Ui);
  return (
    <NavLink
      // py={2}
      mx={0}
      onClick={() => setGameState(setSelectedManifestId(id))}
      label={id}
      active={id === ui.selectedManifestId}
    />
  );
}

export function SelectedCheckpoint() {
  const checkpoint = useAtomValue($SelectedCheckpoint);
  const manifestIds = MANIFEST_IDS_BY_CHECKPOINT[checkpoint.id];
  return (
    <>
      <Flex direction="row" h="100%">
        <Stack
          gap={0}
          style={{
            borderInlineEnd: "1px solid var(--mantine-color-gray-3)",
          }}
        >
          {manifestIds.map((id) => (
            <ManifestLink id={id} key={id} />
          ))}
        </Stack>

        <Box>
          <Title order={3}>{checkpoint.id}</Title>
          <Text>{checkpoint.culture} culture</Text>

          <CheckpointManifestTable checkpoint={checkpoint} />
        </Box>
      </Flex>
    </>
  );
}
