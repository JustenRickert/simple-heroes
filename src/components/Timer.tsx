import { useEffect, useState } from "react";

import { formatTime } from "../util/format-time.ts";
import { tween } from "../util/tween.ts";

export function Timer({ duration }: { duration: number }) {
  const [remaining, setRemaining] = useState(duration);
  useEffect(() => {
    setRemaining(duration);
  }, [duration]);
  useEffect(() => {
    const sub = tween(duration, 0, duration).subscribe(setRemaining);
    return () => {
      sub.unsubscribe();
    };
  }, [duration]);
  return formatTime(remaining);
}
