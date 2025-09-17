import { atom } from "jotai";

export function maxQuestCount() {
  return 5;
}

export const $MaxQuestCount = atom(() => {
  return maxQuestCount();
});
