import {
  distinctUntilChanged,
  EMPTY,
  interval,
  map,
  Observable,
  switchMap,
} from "rxjs";
import { addRandomQuest } from "../../quest/reducers/add-quest.ts";
import { GameState, GameStateReducer } from "../../types.ts";
import { keys } from "../../util/keys.ts";
import { ConfigPlayerUpgradeId } from "../../player/config-upgrade.ts";

const NEW_QUEST_TIMEOUT = 30e3;

export function makeTavernEffect(
  state$: Observable<GameState>
): Observable<GameStateReducer> {
  return state$.pipe(
    map(
      (state) =>
        state.upgrades[ConfigPlayerUpgradeId.Tavern] &&
        keys(state.quests).length < 5
    ),
    distinctUntilChanged(),
    // TODO automatic tavern quest generation?
    switchMap((going) => {
      // if (going)
      //   return interval(NEW_QUEST_TIMEOUT).pipe(map(() => addRandomQuest()));
      return EMPTY;
    })
  );
}
