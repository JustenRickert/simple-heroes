// export function mergeRight<T extends Record<string, any>>(tl: T, tr: T) {
//   if (tl === null) return null as unknown as T;
//   const r: any = {};
//   for (const key of Object.keys(tr)) {
//     if (!(key in tl)) {
//       r[key] = tr[key];
//       continue;
//     }
//     const v = tl[key] ?? tr[key];
//     if (typeof v === "object" && !Array.isArray(v))
//       r[key] = mergeRight(tl[key], tr[key]);
//     else r[key] = v;
//   }
//   return r as T;
// }

export type DeepPartial<T> = T extends object
  ? {
      [P in keyof T]?: DeepPartial<T[P]>;
    }
  : T;

export function mergeRight<T extends object>(
  t: T,
  override: DeepPartial<T>
): T {
  if (override === null) return override;
  if (override === undefined) return t;

  const r = { ...t };
  for (const key of Object.keys(override)) {
    // @ts-expect-error loosey goosey
    if (typeof r[key] === "object" && !Array.isArray(r[key])) {
      // @ts-expect-error loosey goosey
      r[key] = {
        // @ts-expect-error loosey goosey
        ...r[key],
        // @ts-expect-error loosey goosey
        ...mergeRight(r[key], override[key]),
      };
      continue;
    } else {
      // @ts-expect-error loosey goosey
      r[key] = override[key];
    }
  }

  return r as T;
}
