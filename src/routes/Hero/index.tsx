import "./index.css";

import { useAtomValue } from "jotai";

import { AnimatedNumberValue } from "../../components/AnimatedNumberValue.tsx";
import { experienceForLevelUp } from "../../hero/experience-for-level-up.ts";
import { buryDead } from "../../hero/reducers/bury-dead.ts";
import { levelUp } from "../../hero/reducers/level-up.ts";
import { $SelectedHero, setGameState } from "../../state/index.ts";
import { HeroStateType } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { CardQuestsTable } from "./CardQuestsTable.tsx";

function HeroStateQuesting() {
  const hero = useAtomValue($SelectedHero);
  invariant(hero.transient.type === HeroStateType.Battling);
  return (
    <>
      <p>Questing {hero.transient.configId}</p>
    </>
  );
}

function HeroStateSwitch() {
  const hero = useAtomValue($SelectedHero);
  switch (hero.transient.type) {
    case HeroStateType.Nothing:
      return (
        <>
          <p>Doing nothing</p>
        </>
      );

    case HeroStateType.Battling:
      return <HeroStateQuesting />;

    case HeroStateType.Dead:
      return (
        <div>
          DEAD
          <button type="button" onClick={() => setGameState(buryDead(hero.id))}>
            bury dead
          </button>
        </div>
      );
  }
}

export function RouteHero() {
  const hero = useAtomValue($SelectedHero);
  const expNeeded = Math.max(0, experienceForLevelUp(hero) - hero.experience);

  return (
    <div className="route-hero">
      <h2>Hero {hero.id.slice(10)}</h2>

      <p>Level {hero.level}</p>

      <p>
        <AnimatedNumberValue number={hero.experience} />
        exp
      </p>

      {expNeeded > 0 ? (
        <p>{expNeeded}exp to next level</p>
      ) : (
        <button type="button" onClick={() => setGameState(levelUp(hero.id))}>
          level up!
        </button>
      )}

      <HeroStateSwitch />

      <CardQuestsTable />
    </div>
  );
}
