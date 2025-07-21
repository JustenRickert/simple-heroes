export function cond<T>(...mappings: [boolean, T][]) {
  for (const [condition, value] of mappings) if (condition) return value;
  throw new Error("No condition true");
}
