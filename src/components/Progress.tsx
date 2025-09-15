import "./index.css";

import { useLayoutEffect, useRef } from "react";

import { useAtomValue } from "jotai";
import { $BattleDuration, battleDuration } from "../hero/battle.ts";
import { CONFIG_BATTLES } from "../hero/config-battles.ts";
import { Hero, HeroTransientType } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { $QuestDuration, questDuration } from "../hero/quest.ts";
import { $Quest } from "../state/index.ts";
import { healingDuration } from "../hero/transient/healing.ts";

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
  invariant(hero.transient.type === HeroTransientType.Questing);
  const quest = useAtomValue($Quest(hero.transient.questId));
  const battle = quest.battles.find((b) => !b.completed);
  const duration = battle
    ? battleDuration(hero, CONFIG_BATTLES[battle.configId])
    : 0;
  // const duration = questDuration(hero, quest);
  return (
    <Progress startTime={hero.transient.battleStartTime} duration={duration} />
  );
}

function HeroProgressBattling({ hero }: { hero: Hero }) {
  invariant(hero.transient.type === HeroTransientType.Battling);
  const duration = useAtomValue(
    $BattleDuration({
      heroId: hero.id,
      config: CONFIG_BATTLES[hero.transient.configId],
    })
  );
  return <Progress startTime={hero.transient.startTime} duration={duration} />;
}

function HeroProgressHealing({ hero }: { hero: Hero }) {
  invariant(hero.transient.type === HeroTransientType.Healing);
  return (
    <Progress
      startTime={hero.transient.startTime}
      duration={healingDuration()}
    />
  );
}

export function HeroProgress({ hero }: { hero: Hero }) {
  switch (hero.transient.type) {
    case HeroTransientType.Nothing:
    case HeroTransientType.Dead:
      return null;

    case HeroTransientType.Healing:
      return <HeroProgressHealing hero={hero} />;

    case HeroTransientType.Questing:
      return <HeroProgressQuesting hero={hero} />;

    case HeroTransientType.Battling:
      return <HeroProgressBattling hero={hero} />;
  }
}
