export type MessengerId = `messenger-${number}`;

export enum Checkpoint {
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

export enum Elevation {
  High = "high",
  Low = "low",
}

export type Manifest = {
  id: number;
  checkpoints: Checkpoint[];
  difficultyMultiplier: number;
  points: number;
  startTime: number;
  duration: number;
};

export type ManifestNeededForWorking = Pick<
  Manifest,
  "checkpoints" | "points" | "difficultyMultiplier"
>;

export type ActivityTraveling = {
  __type: "Traveling";
  from: Checkpoint;
  to: Checkpoint;
  manifest: ManifestNeededForWorking;
  startTime: number;
};

export type ActivityWorking = {
  __type: "Working";
  checkpoints: Checkpoint[];
  points: number;
  difficultyMultiplier: number;
  lastCheckpointTime: number;
  lastCheckpointIndex: number;
};

export type MessengerUpgrades = {
  points: {
    level: number;
  };

  sprinting: {
    level: number;
  };
  punching: {
    level: number;
  };
  descending: {
    level: number;
  };
  climbing: {
    level: number;
  };
};

export type Messenger = {
  id: MessengerId;
  location: Checkpoint;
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
  manifests: Record<Checkpoint, Manifest[]>;
  messengers: Messenger[];
  ui: Ui;
};
