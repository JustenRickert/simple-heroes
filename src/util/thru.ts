export function thru<S>(s: S, ...fns: ((s: S) => S)[]) {
  return fns.reduce((s, fn) => fn(s), s);
}
