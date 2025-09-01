import "./index.css";

import { useLayoutEffect, useRef } from "react";

import { invariant } from "../util/invariant.ts";
import { Hero, HeroStateType } from "../types.ts";

export function Progress({
  state,
}: {
  state: null | { startTime: number; duration: number };
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const parent = ref.current;
    invariant(parent);
    if (!state) return;

    const since = Date.now() - state.startTime;

    const div = document.createElement("div");
    div.style.width = Math.min(100, 100 * (since / state.duration)) + "%";
    div.style.animation = `${state.duration - since}ms linear load-progress-bar 1`;

    parent.appendChild(div);
    return () => {
      parent.removeChild(div);
    };
  }, [state]);

  return <div ref={ref} className="progress-bar" />;
}

export function MessengerProgress({ messenger }: { messenger: Hero }) {
  switch (messenger.state.type) {
    case HeroStateType.Nothing:
    case HeroStateType.Dead:
      return <Progress state={null} />;

    case HeroStateType.Work:
    case HeroStateType.Event:
      return <Progress state={messenger.state} />;
  }
}
