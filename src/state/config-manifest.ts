import { GameState } from "../types.ts";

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
}

const CONFIG_LIST: ConfigManifest[] = [
  {
    id: ManifestId.LetterDelivery,
    level: 1,
  },
  {
    id: ManifestId.PackageDelivery,
    level: 2,
  },
  { id: ManifestId.CentralSlam, level: 5 },
  { id: ManifestId.DowntownDeathspin, level: 6 },
];

export const CONFIGS = CONFIG_LIST.reduce(
  (acc, r) => {
    acc[r.id] = r;
    return acc;
  },
  {} as Record<ManifestId, ConfigManifest>
);
