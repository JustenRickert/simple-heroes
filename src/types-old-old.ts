export type MessengerId = `messenger-${number}`;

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

export enum CheckpointId {
  Central = "Central",
  DowntownEast = "Downtown East",
  Uptown = "Uptown",

  // DowntownWest = "Downtown West",
  // CedarRiverside = "Cedar Riverside",

  // NorthEast = "NorthEast",
  // NorthLoop = "NorthLoop",

  // Cleveland = "Cleveland",
  // Dinkytown = "Dinkytown",
  // LindenHills = "LindenHills",
  // NearNorth = "NearNorth",
  // SouthWest = "SouthWest",
}

export type Checkpoint = {
  id: CheckpointId;
  unlocked: boolean;
  culture: number;
  level: number;
};

export enum Elevation {
  High = "high",
  Low = "low",
}

export type Ephemeral = {
  state: "active" | "inactive";
  startTime: number;
  duration: number;
};

export type Manifest = {
  id: ManifestId;
  unlocked: boolean;
  stats: {
    unlockedTime?: number;
    timesSucceeded: number;
    timesFailed: number;
  };
  ephemeral?: Ephemeral;
};

export type Manifesting = {
  __type: "Manifesting";
  checkpointId: CheckpointId;
  manifestId: ManifestId;
  timer: {
    duration: number;
    startTime: number;
  };
};

export enum MessengerUpgradeType {
  Culture = "culture",
  Speed = "speed",
  Endurance = "endurance",
}

export type MessengerUpgrades = {
  [MessengerUpgradeType.Culture]: { level: number };
  [MessengerUpgradeType.Speed]: { level: number };
  [MessengerUpgradeType.Endurance]: { level: number };
};

export type Traveling = {
  __type: "Traveling";
  from: CheckpointId;
  to: CheckpointId;
  startTime: number;
  duration: number;
};

export type Messenger = {
  id: MessengerId;
  location: CheckpointId;
  activity: Manifesting | Traveling | null;
  experience: number;
  level: number;
  upgrades: MessengerUpgrades;
  stats: {
    totalManifestsCompleted: number;
    totalPointsCollected: number;
  };
};

export type Stats = {
  // TODO should be computed?
  totalManifestsCompleted: number;
  totalPointsCollected: number;
};

export enum Page {
  Messengers = "messengers",
  Checkpoints = "checkpoints",
  Stats = "stats",
  Map = "map",
}

export type Ui = {
  page: Page;
  selectedMessengerId: MessengerId;
  selectedCheckpointId: CheckpointId;
  selectedManifestId: ManifestId;
};

export type GameNotification = {
  id: number;
  message: string;
};

export type GameState = {
  notifications: GameNotification[];
  stats: Stats;
  points: number;
  messengers: Messenger[];
  ui: Ui;
  checkpoints: Record<CheckpointId, Checkpoint>;
  manifests: Record<ManifestId, Manifest>;
};

export type GameStateReducer = (state: GameState) => GameState;

export enum GameActionType {
  FAIL_MESSENGER_MANIFEST_ACTIVITY = "FAIL_MESSENGER_MANIFEST_ACTIVITY",
  SUCCEED_MESSENGER_MANIFEST_ACTIVITY = "SUCCEED_MESSENGER_MANIFEST_ACTIVITY",
}

export interface GameAction {
  type: GameActionType;
}
