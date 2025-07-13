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

export type Task = {
  checkpoints: Checkpoint[];
  points: number;
  difficultyMultiplier: number;
  lastCheckpointTime: number;
  lastCheckpointIndex: number;
};

export type Messenger = {
  id: MessengerId;
  task: Task | null;
};

export type Stats = {
  totalManifestsCompleted: number;
  totalPointsCollected: number;
};

export type Manifest = {
  id: number;
  route: Checkpoint[];
  difficultyMultplier: number;
  points: number;
  startTime: number;
  duration: number;
};

export enum Page {
  Messengers = "messengers",
  Checkpoints = "checkpoints",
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
