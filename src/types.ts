import { ManifestId } from "./state/config-checkpoint.ts";

export type MessengerId = `messenger-${number}`;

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
  manifests: Manifest[];
  culture: number;
  level: number;
};

export enum Elevation {
  High = "high",
  Low = "low",
}

type Ephemeral = {
  state: "active" | "inactive";
  startTime: number;
  duration: number;
};

export type Manifest = {
  id: ManifestId;
  checkpointId: CheckpointId;
  unlocked: boolean;
  stats: {
    unlockedTime?: number;
  };
  ephemeral?: Ephemeral;
};

export type Manifesting = {
  __type: "Manifesting";
  reference: {
    checkpointId: CheckpointId;
    manifestId: ManifestId;
  };
  timer: {
    duration: number;
    startTime: number;
  };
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
  // manifests: Record<ManifestId, Manifest>;
};
