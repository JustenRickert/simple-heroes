import { CheckpointId, ManifestId } from "../types-old.ts";
import { makeRecord } from "../util/make-record.ts";

export interface ConfigManifest {
  id: ManifestId;
  checkpointId: CheckpointId;
  level: number;

  ephemeral?: {
    inactiveDuration: number;
    activeDuration: number;
  };
}

export type ConfigCheckpoint = {
  id: CheckpointId;
  difficulty: number;
};

const MINUTE = 60e3;
const HOUR = 60 * MINUTE;

export const CONFIG_MANIFEST_LIST: ConfigManifest[] = [
  {
    id: ManifestId.CentralLetterDelivery,
    checkpointId: CheckpointId.Central,
    level: 1,
  },
  {
    id: ManifestId.CentralPackageDelivery,
    checkpointId: CheckpointId.Central,
    level: 3,
  },
  {
    id: ManifestId.CentralSlam,
    checkpointId: CheckpointId.Central,
    level: 10,
    ephemeral: {
      inactiveDuration: 5 * MINUTE,
      activeDuration: MINUTE,
    },
  },

  {
    id: ManifestId.DowntownEastPackageDelivery,
    checkpointId: CheckpointId.DowntownEast,
    level: 5,
  },
  {
    id: ManifestId.DowntownEastDeathspin,
    checkpointId: CheckpointId.DowntownEast,
    level: 20,
    ephemeral: {
      inactiveDuration: 10 * MINUTE,
      activeDuration: MINUTE,
    },
  },

  {
    id: ManifestId.CentralPackageDelivery,
    checkpointId: CheckpointId.Uptown,
    level: 1,
  },
];

export const MANIFEST_IDS_BY_CHECKPOINT: Record<CheckpointId, ManifestId[]> =
  CONFIG_MANIFEST_LIST.reduce(
    (idsByCheckpoint, config) => {
      idsByCheckpoint[config.checkpointId] ??= [];
      idsByCheckpoint[config.checkpointId].push(config.id);
      return idsByCheckpoint;
    },
    {} as Record<CheckpointId, ManifestId[]>
  );

export const CONFIG_CHECKPOINT_LIST: ConfigCheckpoint[] = [
  {
    id: CheckpointId.Central,
    difficulty: 1,
  },
  {
    id: CheckpointId.DowntownEast,
    difficulty: 2,
  },
  {
    id: CheckpointId.Uptown,
    difficulty: 3,
  },
];

export const CONFIG_CHECKPOINTS = makeRecord(CONFIG_CHECKPOINT_LIST);
export const CONFIG_MANIFESTS = makeRecord(CONFIG_MANIFEST_LIST);
