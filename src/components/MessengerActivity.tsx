import { useAtomValue } from "jotai";
import { Button, List, Text, Typography } from "@mantine/core";

import { $ManifestsList, $Messenger } from "../state/index.ts";
import { isManifesting, isTraveling } from "../state/messenger.ts";
import type { MessengerId } from "../types.ts";
import { CONFIG_MANIFESTS } from "../state/config-checkpoint.ts";

function MessengerAvailableManifests({ id }: { id: MessengerId }) {
  const manifests = useAtomValue($ManifestsList);
  const messenger = useAtomValue($Messenger(id));
  return (
    <List>
      {manifests
        .filter(
          (manifest) =>
            !manifest.ephemeral || manifest.ephemeral.state === "active"
        )
        .map((manifest) => {
          const config = CONFIG_MANIFESTS[manifest.id];
          return (
            <List.Item>
              <Typography>
                <Button mx="0.5em" size="compact-xs">
                  Send
                </Button>
                <em>{manifest.id}</em> in <em>{config.checkpointId}</em>
              </Typography>
            </List.Item>
          );
        })}
    </List>
  );
}

export function MessengerActivity({ id }: { id: MessengerId }) {
  const { activity } = useAtomValue($Messenger(id));

  if (!activity) {
    return (
      <>
        <Text>Currently none. Suggested manifests:</Text>
        <MessengerAvailableManifests id={id} />
      </>
    );
  }

  if (isManifesting(activity)) {
    return <div>Doing {activity.reference.manifestId}</div>;
  }

  if (isTraveling(activity)) {
    return (
      <div>
        Traveling to {activity.from} {activity.to}
      </div>
    );
  }

  return <div>No current activity</div>;
}
