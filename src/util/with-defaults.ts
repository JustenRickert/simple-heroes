type DeepPartial<T> = T extends object
  ? {
      [P in keyof T]?: DeepPartial<T[P]>;
    }
  : T;

// Is this just mergeLeft?
export function withDefaults<T extends object>(t: T, default_: DeepPartial<T>) {
  if (default_ === undefined) return t;
  const r = { ...t };
  for (const key of Object.keys(default_)) {
    // @ts-expect-error loosey goosey
    if (!(key in r)) r[key] = default_[key];
    // @ts-expect-error loosey goosey
    else if (typeof r[key] === "object" && !Array.isArray(r[key])) {
      // @ts-expect-error loosey goosey
      if (default_[key] === null) continue;
      // @ts-expect-error loosey goosey
      r[key] = withDefaults(r[key], default_[key]);
    }
  }
  return r as T;
}
