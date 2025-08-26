import "./index.css";

import { useLayoutEffect, useRef } from "react";

import { invariant } from "../util/invariant.ts";

export function Progress({
  activity,
}: {
  activity: null | { startTime: number; duration: number };
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const parent = ref.current;
    invariant(parent);
    if (!activity) return;

    const since = Date.now() - activity.startTime;

    const div = document.createElement("div");
    div.style.width = Math.min(100, 100 * (since / activity.duration)) + "%";
    div.style.animation = `${activity.duration - since}ms linear load-progress-bar 1`;

    parent.appendChild(div);
    return () => {
      parent.removeChild(div);
    };
  }, [activity]);

  return <div ref={ref} className="progress-bar" />;
}
