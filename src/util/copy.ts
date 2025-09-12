import { invariant } from "./invariant.ts";

export function copy<T extends Record<PropertyKey, unknown>>(t: T) {
  invariant(t);
  return { ...t };
}
