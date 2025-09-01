import "./index.css";

import { useAtomValue } from "jotai";

import { AnimatedNumberValue } from "../../components/AnimatedNumberValue.tsx";
import { work } from "../../player/reducers.ts";
import { $Gold, setGameState } from "../../state/index.ts";

export function RoutePlayer() {
  const gold = useAtomValue($Gold);
  return (
    <div>
      <h2>Player</h2>

      <p>
        <AnimatedNumberValue number={gold} /> gold. Work for more.
      </p>
      <button type="button" onClick={() => setGameState(work())}>
        work
      </button>
    </div>
  );
}
