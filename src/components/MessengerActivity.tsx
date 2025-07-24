import { Box, Button, List, Progress, Text, Typography } from "@mantine/core";
import { useAtomValue } from "jotai";
import { useEffect, useState } from "react";

import { CONFIG_MANIFESTS, ManifestId } from "../state/config-checkpoint.ts";
import {
  $Checkpoint,
  $Manifest,
  $ManifestsList,
  $Messenger,
  setGameState,
} from "../state/index.ts";
import {
  isManifesting,
  isTraveling,
  messengerManifestDuration,
  messengerManifestSuccessChance,
} from "../state/messenger.ts";
import { startMessengerManifestingActivity } from "../state/reducers/start-messenger-manifesting-activity.ts";
import type { MessengerId } from "../types.ts";

function ManifestItem({
  id,
  messengerId,
}: {
  id: ManifestId;
  messengerId: MessengerId;
}) {
  const config = CONFIG_MANIFESTS[id];
  const checkpoint = useAtomValue($Checkpoint(config.checkpointId));
  const manifest = useAtomValue($Manifest(id));
  const messenger = useAtomValue($Messenger(messengerId));
  if (!checkpoint.unlocked || !manifest.unlocked) return null;
  if (manifest.ephemeral?.state === "inactive") return null;
  const successChance = messengerManifestSuccessChance(messenger, manifest);
  const duration = messengerManifestDuration(messenger, manifest);
  return (
    <List.Item>
      <Typography>
        <Button
          mx="0.5em"
          size="compact-xs"
          onClick={() =>
            setGameState(startMessengerManifestingActivity(messengerId, id))
          }
        >
          Send
        </Button>
        <em>{manifest.id}</em> in <em>{config.checkpointId}</em> (
        {(duration / 1e3).toFixed(0)}s @ {(100 * successChance).toFixed(0)}%)
      </Typography>
    </List.Item>
  );
}

function MessengerAvailableManifests({ id }: { id: MessengerId }) {
  const manifests = useAtomValue($ManifestsList);
  return (
    <List>
      {manifests.map((manifest) => (
        <ManifestItem id={manifest.id} messengerId={id} />
      ))}
    </List>
  );
}

function MovingProgress({
  timer,
}: {
  timer: { duration: number; startTime: number };
}) {
  // console.log("updating yeah?");
  // const getValue = () =>
  //   (100 * (Date.now() - timer.startTime)) / timer.duration;
  // const [value, setValue] = useState(getValue);
  // useEffect(() => {
  //   setValue(100);
  // }, []);
  // useEffect(() => {
  //   setValue(getValue());
  //   setTimeout(() => {
  //     setValue(100);
  //   });
  // }, [timer]);
  return <Progress animated value={100} transitionDuration={timer.duration} />;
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
    return (
      <Box>
        Doing {activity.reference.manifestId}
        <MovingProgress timer={activity.timer} />
      </Box>
    );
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
