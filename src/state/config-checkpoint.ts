import { CheckpointId, GameState } from "../types.ts";

export enum ManifestId {
  LetterDelivery = "Letter Delivery",
  PackageDelivery = "Package Delivery",

  CentralSlam = "Central Slam",
  DowntownDeathspin = "Downtown Deathspin",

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
  level: number;
  ephemeral?: {
    inactiveDuration: number;
    activeDuration: number;
  };
}

export type ConfigCheckpoint = {
  id: CheckpointId;
  difficulty: number;
  manifests: Record<ManifestId, ConfigManifest>;
};

function makeRecord<S extends string, T extends { id: S }>(ts: T[]) {
  return ts.reduce(
    (acc, t) => {
      acc[t.id] = t;
      return acc;
    },
    {} as Record<S, T>
  );
}

const MINUTE = 60e3;
const HOUR = 60 * MINUTE;

const CONFIG_LIST: ConfigCheckpoint[] = [
  {
    id: CheckpointId.Central,
    difficulty: 1,
    manifests: makeRecord([
      { id: ManifestId.LetterDelivery, level: 1 },
      { id: ManifestId.PackageDelivery, level: 2 },
      {
        id: ManifestId.CentralSlam,
        level: 5,
        ephemeral: {
          inactiveDuration: 5 * MINUTE,
          activeDuration: MINUTE,
        },
      },
    ]),
  },
  {
    id: CheckpointId.DowntownEast,
    difficulty: 2,
    manifests: makeRecord([
      { id: ManifestId.LetterDelivery, level: 1 },
      { id: ManifestId.PackageDelivery, level: 2 },
    ]),
  },
  {
    id: CheckpointId.Uptown,
    difficulty: 3,
    manifests: makeRecord([{ id: ManifestId.PackageDelivery, level: 1 }]),
  },
];

export const CONFIG_CHECKPOINTS = CONFIG_LIST.reduce(
  (acc, r) => {
    acc[r.id] = r;
    return acc;
  },
  {} as Record<CheckpointId, ConfigCheckpoint>
);
