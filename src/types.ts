export type MessengerId = `messenger-${number}`;

export enum CheckpointId {
  Central = "Central",
  DowntownEast = "Downtown East",
  DowntownWest = "Downtown West",
  CedarRiverside = "Cedar Riverside",

  NorthEast = "NorthEast",
  NorthLoop = "NorthLoop",

  // Cleveland = "Cleveland",
  // Dinkytown = "Dinkytown",
  // LindenHills = "LindenHills",
  // NearNorth = "NearNorth",
  // SouthWest = "SouthWest",
  // Uptown = "Uptown",
}

export type Checkpoint = {
  id: CheckpointId;
  unlocked: boolean;
  manifests: Manifest[];
  culture: number;
  level: number;
};

export enum Elevation {
  High = "high",
  Low = "low",
}

export type Manifest = {
  id: number;
  checkpoints: CheckpointId[];
  level: number;
  points: number;
  startTime: number;
  duration: number;
};

export type ManifestNeededForWorking = Pick<
  Manifest,
  "checkpoints" | "points" | "level"
>;

export type ActivityTraveling = {
  __type: "Traveling";
  from: CheckpointId;
  to: CheckpointId;
  manifest: ManifestNeededForWorking;
  startTime: number;
};

export type ActivityWorking = {
  __type: "Working";
  checkpoints: CheckpointId[];
  points: number;
  level: number;
  lastCheckpointTime: number;
  lastCheckpointIndex: number;
};

export type MessengerUpgrades = {
  experience: { level: number };
  culture: { level: number };
  points: { level: number };

  sprinting: { level: number };
  punching: { level: number };
  descending: { level: number };
  climbing: { level: number };
};

export type Messenger = {
  id: MessengerId;
  location: CheckpointId;
  activity: ActivityTraveling | ActivityWorking | null;
  experience: number;
  level: number;
  upgrades: MessengerUpgrades;
  stats: {
    totalManifestsCompleted: number;
    totalPointsCollected: number;
  };
};

export type Stats = {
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
  selectedMessengerId: "" | MessengerId;
};

export type GameState = {
  stats: Stats;
  points: number;
  messengers: Messenger[];
  ui: Ui;
  checkpoints: Record<CheckpointId, Checkpoint>;
  // checkpointsUnlocked: Record<Checkpoint, boolean>;
};
