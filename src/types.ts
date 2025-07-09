export type MessengerId = `messenger-${number}`;

export enum Checkpoint {
  Central = "Central",
  DowntownEast = "DowntownEast",
  DowntownWest = "DowntownWest",
  CedarRiverside = "CederRiverside",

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

export type GameState = {
  points: number;
  messengers: Messenger[];
};
