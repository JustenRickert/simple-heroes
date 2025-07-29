import { invariant } from "./invariant.ts";

export function update<
  Key extends string,
  T,
  R extends Record<Key, T>,
  Fn extends (t: T) => T,
>(r: R, fn: Fn) {
  if (typeof r !== "object") return r;
  invariant(!Array.isArray(e));
  return (Object.keys(r) as Key[]).reduce(
    (r, k) => {
      r[k] = update(r[k], (t) => t[k]);
      return r;
    },
    { ...r } as R
  );
}
