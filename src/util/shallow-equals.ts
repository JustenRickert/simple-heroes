export function shallowEquals<T extends Record<PropertyKey, unknown>>(
  l: T,
  r: T
) {
  if (l === r) return true;

  const ls = Object.keys(l) as (keyof T)[];
  const rs = Object.keys(r) as (keyof T)[];

  if (rs.length != ls.length) return false;

  for (let i = 0; i < ls.length; i++) {
    const key = ls[i];

    if (l[key] !== r[key] || !Object.prototype.hasOwnProperty.call(r, key))
      return false;
  }
  return true;
}
