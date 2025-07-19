import type { GameState, Manifest, MessengerId } from "../../types.ts";
import { chance } from "../../util/chance.ts";
import { deviationInt } from "../../util/deviation-int.ts";
import { invariant } from "../../util/invariant.ts";
import { randomFloat } from "../../util/random-float.ts";
import { setId } from "../../util/set-id.ts";
import { updateId } from "../../util/update-id.ts";
import { CONFIG_MANIFESTS } from "../config-checkpoint.ts";
import { getGameState } from "../index.ts";
import {
  makeMessengerManifestingActivity,
  messengerManifestExperienceGain,
  messengerManifestSuccessChance,
} from "../messenger.ts";

export type Reducer = (state: GameState) => GameState;

export function startMessengerManifestingActivity(
  id: MessengerId,
  manifest: Manifest
): Reducer {
  return (state) => {
    const messenger = state.messengers.find((m) => m.id === id);
    invariant(messenger && !messenger.activity);
    return {
      ...state,
      messengers: updateId(
        id,
        (m) => ({ ...m, activity: makeMessengerManifestingActivity(manifest) }),
        state.messengers
      ),
    };
  };
}

export function completeMessengerManifestingActivity(id: MessengerId): Reducer {
  const POINT_BASE = 5;
  const POINT_RATE = 0.35;

  const success: Reducer = (state) => {
    const messenger = state.messengers.find((m) => m.id === id);
    invariant(messenger && messenger.activity?.__type === "Manifesting");
    const { checkpointId, manifestId } = messenger.activity.reference;
    const manifest = state.manifests[manifestId];
    const config = CONFIG_MANIFESTS[manifestId];
    const points = deviationInt(
      POINT_BASE * (1 + POINT_RATE) ** config.level,
      0.1
    );
    const experience = deviationInt(
      messengerManifestExperienceGain(manifest),
      0.1
    );
    return {
      ...state,
      stats: {
        ...state.stats,
        totalManifestsCompleted: state.stats.totalManifestsCompleted + 1,
        totalPointsCollected: state.stats.totalPointsCollected + points,
      },
      points: state.points + points,
      checkpoints: updateId(
        checkpointId,
        (checkpoint) => ({
          ...checkpoint,
          [checkpointId]: {
            ...checkpoint,
            culture: checkpoint.culture + 1,
          },
        }),
        state.checkpoints
      ),
      messengers: setId(
        {
          ...messenger,
          experience: messenger.experience + experience,
          stats: {
            totalManifestsCompleted:
              messenger.stats.totalManifestsCompleted + 1,
            totalPointsCollected: messenger.stats.totalPointsCollected + points,
          },
          activity: null,
        },
        state.messengers
      ),
    };
  };

  const failure: Reducer = (state) => {
    const messenger = state.messengers.find((m) => m.id === id);
    invariant(messenger && messenger.activity?.__type === "Manifesting");
    const { manifestId } = messenger.activity.reference;
    const manifest = state.manifests[manifestId];
    const experience = deviationInt(
      randomFloat(1 / 4, 1 / 2) * messengerManifestExperienceGain(manifest),
      0.1
    );
    return {
      ...state,
      messengers: updateId(
        id,
        (messenger) => ({
          ...messenger,
          experience: messenger.experience + experience,
          activity: null,
        }),
        state.messengers
      ),
    };
  };

  return (state) => {
    const messenger = state.messengers.find((m) => m.id === id);
    invariant(messenger && messenger.activity?.__type === "Manifesting");
    const { manifestId } = messenger.activity.reference;
    const manifest = state.manifests[manifestId];

    if (chance(messengerManifestSuccessChance(messenger, manifest)))
      return success(state);
    return failure(state);
  };
}
