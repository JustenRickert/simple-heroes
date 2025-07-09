import { invariant } from "./invariant.ts";

export function sample<T>(ts: T[]) {
  invariant(ts.length);
  return ts[Math.floor(Math.random() * ts.length)];
}
