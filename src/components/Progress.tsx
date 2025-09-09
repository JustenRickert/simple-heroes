import "./index.css";

import { useLayoutEffect, useRef } from "react";

import { invariant } from "../util/invariant.ts";
import { Hero, HeroStateType } from "../types.ts";
import { heroNextCost } from "../hero/next-cost.ts";
import { useAtomValue } from "jotai";
import { $BattleDuration } from "../hero/battle.ts";
import { CONFIG_BATTLES } from "../hero/config-quests.ts";

export function Progress({
  startTime,
  duration,
}: {
  startTime: number;
  duration: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const parent = ref.current;
    invariant(parent);

    const since = Date.now() - startTime;

    const div = document.createElement("div");
    div.style.width = Math.min(100, 100 * (since / duration)) + "%";
    div.style.animation = `${duration - since}ms linear load-progress-bar 1`;

    parent.appendChild(div);
    return () => {
      parent.removeChild(div);
    };
  }, [duration, startTime]);

  return <div ref={ref} className="progress-bar" />;
}

function HeroProgressQuesting({ hero }: { hero: Hero }) {
  invariant(hero.transient.type === HeroStateType.Battling);
  const duration = useAtomValue(
    $BattleDuration({
      heroId: hero.id,
      config: CONFIG_BATTLES[hero.transient.configId],
    })
  );
  return <Progress startTime={hero.transient.startTime} duration={duration} />;
}

export function HeroProgress({ hero }: { hero: Hero }) {
  switch (hero.transient.type) {
    case HeroStateType.Nothing:
    case HeroStateType.Dead:
      return null;

    case HeroStateType.Battling:
      return <HeroProgressQuesting hero={hero} />;
  }
}
