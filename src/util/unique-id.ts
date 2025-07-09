import timestamp from "monotonic-timestamp";

export function uniqueId() {
  return timestamp() as number;
}
