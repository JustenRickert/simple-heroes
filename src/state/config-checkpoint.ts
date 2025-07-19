import { observeOn } from "rxjs";
import { CheckpointId, GameState } from "../types.ts";
import { makeRecord } from "../util/make-record.ts";

export enum ManifestId {
  CentralLetterDelivery = "Letter Delivery",
  CentralPackageDelivery = "Package Delivery",
  CentralSlam = "Central Slam",

  DowntownEastPackageDelivery = "Delivery",
  DowntownEastDeathspin = "Downtown Deathspin",

  // BushwickBurnout = "Bushwick Burnout",
  // FultonFlatline = "Fulton Flatline",
  // DowntownDeathspin = "Downtown Deathspin"

  // Red Hook Ripper

  // Harlem Hustle

  // Dumbo Dash

  // Gowanus Gauntlet

  // Chinatown Charge

  // SoMa Slaughter

  // Pilsen Pursuit

  // Mission Madness

  // Subtle/Playful/Ironic
  // Park Slope Skid

  // Echo Park Escape

  // Silver Lake Spinout

  // Wicker Park Whirlwind

  // Capitol Hill Creep

  // Greenpoint Grind

  // Logan Loop

  // Fremont Fiasco

  // Old Town Outrun

  // Ballard Burn

  // Aggressive/Competitive Tone
  // Bronx Blitz

  // Compton Crusher

  // Oakland Overdrive

  // East Side Elimination

  // Lower East Lash

  // Southie Sprint

  // North End Knockout

  // West Philly Whiplash

  // Back Bay Blowout
}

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

const CONFIG_CHECKPOINT_LIST: ConfigCheckpoint[] = [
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
