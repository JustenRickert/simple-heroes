import { Title } from "@mantine/core";
import { useAtomValue } from "jotai";

import { $Checkpoint, $Ui } from "../../state/index.ts";

export function SelectedCheckpoint() {
  const ui = useAtomValue($Ui);
  const checkpoint = useAtomValue($Checkpoint(ui.selectedCheckpointId));
  return (
    <>
      <Title order={3}>
        {checkpoint.id} ({checkpoint.culture} culture)
      </Title>
    </>
  );
}
