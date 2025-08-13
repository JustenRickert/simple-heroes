import { EMPTY, Observable } from "rxjs";

import { GameState } from "../../types-old.ts";

// function unlockCheckpoint(checkpointId: CheckpointId) {
//   return (state: GameState): GameState => {
//     const checkpoint = { ...state.checkpoints[checkpointId], unlocked: true };
//     return {
//       ...state,
//       checkpoints: {
//         ...state.checkpoints,
//         [checkpointId]: checkpoint,
//       },
//     };
//   };
// }

export function makeCheckpointEffect(state$: Observable<GameState>) {
  //   state$.pipe(
  //     mergeMap((state) => from(Object.values(state.checkpoints))),
  //     groupBy((checkpoint) => checkpoint.id),
  //     mergeMap((checkpoint$) =>
  //       checkpoint$.pipe(
  //         distinctUntilChanged(),
  //         filter((checkpoint) => !checkpoint.unlocked),
  //         tap((checkpoint) => {
  //             const config = CONFIG_CHECKPOINTS[checkpoint.id]
  //             if (config)
  //         //   setGameState(unlockCheckpoint(checkpoint.id));
  //         })
  //       )
  //     )
  //   );
  return EMPTY;
}
