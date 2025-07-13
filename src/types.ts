export type MessengerId = `messenger-${number}`;

export enum Checkpoint {
  Central = "Central",
  DowntownEast = "Downtown East",
  DowntownWest = "Downtown West",
  CedarRiverside = "Cedar Riverside",

  // Cleveland = "Cleveland",
  // Dinkytown = "Dinkytown",
  // LindenHills = "LindenHills",
  // NearNorth = "NearNorth",
  // NorthEast = "NorthEast",
  // NorthLoop = "NorthLoop",
  // SouthWest = "SouthWest",
  // Uptown = "Uptown",
}

export type Traveling = {
  __type: "Traveling";
  from: Checkpoint;
  to: Checkpoint;
  manifest: Manifest;
  startTime: number;
};

export type Working = {
  __type: "Working";
  checkpoints: Checkpoint[];
  points: number;
  difficultyMultiplier: number;
  lastCheckpointTime: number;
  lastCheckpointIndex: number;
};

export type Messenger = {
  id: MessengerId;
  location: Checkpoint;
  activity: Traveling | Working | null;
};

export type Stats = {
  totalManifestsCompleted: number;
  totalPointsCollected: number;
};

export type Manifest = {
  id: number;
  checkpoints: Checkpoint[];
  difficultyMultplier: number;
  points: number;
  startTime: number;
  duration: number;
};

export enum Page {
  Messengers = "messengers",
  Checkpoints = "checkpoints",
  Stats = "stats",
}

export type Ui = {
  page: Page;
};

export type GameState = {
  stats: Stats;
  points: number;
  manifests: Record<Checkpoint, Manifest[]>;
  messengers: Messenger[];
  ui: Ui;
};
