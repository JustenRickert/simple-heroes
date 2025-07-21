export function pipe<S>(...fns: ((s: S) => S)[]) {
  return (s: S) => fns.reduce((s, fn) => fn(s), s);
}
