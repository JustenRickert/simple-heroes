import { entries } from "./entries.ts";

export function styles(...ss: (string | { [className: string]: boolean })[]) {
  return ss
    .map((s) => {
      if (typeof s === "string") return s;
      return entries(s)
        .filter(([, v]) => v)
        .map(([k]) => k)
        .join(" ");
    })
    .filter(Boolean)
    .join(" ");
}
