export function combineReducers<S>(...fns: ((s: S) => S)[]): (s: S) => S {
  return (s: S) => fns.reduce((s, fn) => fn(s), s);
}
