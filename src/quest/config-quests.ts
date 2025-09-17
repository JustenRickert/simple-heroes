import { ConfigBattleId } from "../hero/config-battles.ts";
import { QuestType } from "../types.ts";
import { makeKeyedRecord } from "../util/make-record.ts";

export interface ConfigQuest {
  type: QuestType;
  battleIds: ConfigBattleId[];
  battleCountRange: [number, number];
}

export const CONFIG_QUEST_LIST: ConfigQuest[] = [
  {
    type: QuestType.Town,
    battleIds: [
      ConfigBattleId.BasementRat,
      ConfigBattleId.ForestBat,
      ConfigBattleId.Thief,
    ],
    battleCountRange: [2, 3],
  },
  {
    type: QuestType.Forest,
    battleIds: [
      ConfigBattleId.ForestBat,
      ConfigBattleId.Thief,
      ConfigBattleId.WoodsDog,
      ConfigBattleId.ForestWolf,
    ],
    battleCountRange: [3, 7],
  },
  {
    type: QuestType.Cave,
    battleIds: [
      ConfigBattleId.CaveBat,
      ConfigBattleId.Thief,
      ConfigBattleId.WoodsDog,
      ConfigBattleId.ForestWolf,
      ConfigBattleId.CaveBear,
    ],
    battleCountRange: [5, 11],
  },
];

export const CONFIG_QUESTS = makeKeyedRecord("type", CONFIG_QUEST_LIST);
