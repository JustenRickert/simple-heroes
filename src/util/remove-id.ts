import { copy } from "./copy.ts";

export function removeId<Id extends string, T extends { id: Id } | null>(
  id: Id,
  ts: Record<Id, T>
) {
  ts = copy(ts);
  delete ts[id];
  return ts;
}
