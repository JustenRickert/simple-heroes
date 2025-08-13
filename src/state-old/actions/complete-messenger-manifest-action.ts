import {
  GameActionType,
  MessengerUpgradeType,
  type MessengerId,
} from "../../types-old.ts";
import { chance } from "../../util/chance.ts";
import { deviationInt } from "../../util/deviation-int.ts";
import { invariant } from "../../util/invariant.ts";
import { randomFloat } from "../../util/random-float.ts";
import { CONFIG_MANIFESTS } from "../config-checkpoint.ts";
import { ManifestId } from "../../types-old.ts";
import { getGameState } from "../index.ts";
import {
  messengerManifestExperienceGain,
  messengerManifestSuccessChance,
} from "../messenger.ts";

export interface CompleteMessengerManifestActivityAction {
  type:
    | GameActionType.SUCCEED_MESSENGER_MANIFEST_ACTIVITY
    | GameActionType.FAIL_MESSENGER_MANIFEST_ACTIVITY;

  manifestId: ManifestId;
  messengerId: MessengerId;

  culture: number;
  experience: number;
  points: number;
}

export function makeCompleteMessangerManifestAction(
  id: MessengerId
): CompleteMessengerManifestActivityAction {
  const POINT_BASE = 5;
  const POINT_RATE = 0.1;

  const state = getGameState();
  const messenger = state.messengers.find((m) => m.id === id);
  invariant(messenger && messenger.activity?.__type === "Manifesting");
  const { manifestId } = messenger.activity;
  const manifest = state.manifests[manifestId];
  const config = CONFIG_MANIFESTS[manifestId];

  if (chance(messengerManifestSuccessChance(messenger, manifest))) {
    const points = deviationInt(
      POINT_BASE * (1 + POINT_RATE) ** config.level,
      0.1
    );
    const experience = deviationInt(
      messengerManifestExperienceGain(manifest),
      0.1
    );
    const culture = deviationInt(
      messenger.upgrades[MessengerUpgradeType.Culture].level,
      0.1
    );
    return {
      type: GameActionType.SUCCEED_MESSENGER_MANIFEST_ACTIVITY,
      messengerId: id,
      manifestId: manifest.id,
      points: points,
      culture,
      experience,
    };
  }

  const experience = deviationInt(
    randomFloat(1 / 4, 1 / 2) * messengerManifestExperienceGain(manifest),
    0.1
  );
  const culture = deviationInt(
    randomFloat(1 / 4, 1 / 2) *
      messenger.upgrades[MessengerUpgradeType.Culture].level,
    0.1
  );

  return {
    type: GameActionType.FAIL_MESSENGER_MANIFEST_ACTIVITY,
    messengerId: messenger.id,
    manifestId: manifest.id,
    points: 0,
    culture,
    experience,
  };
}
