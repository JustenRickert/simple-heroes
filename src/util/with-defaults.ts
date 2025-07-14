type DeepPartial<T> = T extends object
  ? {
      [P in keyof T]?: DeepPartial<T[P]>;
    }
  : T;

export function withDefaults<T extends {}>(t: T, default_: DeepPartial<T>) {
  const r: any = { ...t };
  for (const key of Object.keys(default_)) {
    if (!(key in r)) r[key] = (default_ as any)[key];
    else if (typeof r[key] === "object" && !Array.isArray(r[key])) {
      if ((default_ as any)[key] === null) continue;
      r[key] = withDefaults(r[key], (default_ as any)[key]);
    }
  }
  return r as T;
}
