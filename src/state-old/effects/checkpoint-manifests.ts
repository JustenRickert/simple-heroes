import {
  distinctUntilChanged,
  EMPTY,
  from,
  groupBy,
  map,
  merge,
  mergeMap,
  Observable,
  switchMap,
  tap,
  throttleTime,
  timeInterval,
} from "rxjs";

import { GameState } from "../../types-old.ts";
import { deviatingTimer } from "../../util/deviating-timer.ts";
import { shallowEquals } from "../../util/shallow-equals.ts";
import { CONFIG_MANIFESTS } from "../config-checkpoint.ts";
import { setGameState } from "../index.ts";
import { unlockManifest } from "../reducers/unlock-manifest.ts";
import {
  toggleManifestEphemeralityInactive,
  toggleManifestEphemeralityActive,
} from "../reducers/toggle-manifest-ephemerality.ts";
import { invariant } from "../../util/invariant.ts";

export function makeCheckpointManifestsEffect(state$: Observable<GameState>) {
  const manifest$$ = state$.pipe(
    map((state) => ({
      checkpoints: state.checkpoints,
      manifests: state.manifests,
    })),
    distinctUntilChanged(shallowEquals),
    mergeMap(({ checkpoints, manifests }) =>
      from(
        Object.values(manifests).map((manifest) => ({
          checkpoint: checkpoints[CONFIG_MANIFESTS[manifest.id].checkpointId],
          manifest,
        }))
      )
    ),
    groupBy(({ manifest }) => manifest.id),
    map((manifest$) => manifest$.pipe(distinctUntilChanged(shallowEquals)))
  );

  /**
   * TODO browsers block timers when they're not in focus, so we need do some
   * fancy future-time calculation to determine ephemeral state. Otherwise, when
   * coming out of sleep, the page will just have all the ephemeral manifests
   * toggled active
   */
  const toggleManifestEphemerality$ = manifest$$.pipe(
    mergeMap((manifest$) =>
      manifest$.pipe(
        throttleTime(1e3),
        switchMap(({ manifest, manifest: { id, ephemeral } }) => {
          if (!ephemeral) return EMPTY;
          const since = Date.now() - ephemeral.startTime;
          console.log("starting timer", ephemeral.duration - since);
          return deviatingTimer(ephemeral.duration - since).pipe(
            timeInterval(),
            tap(({ interval }) => {
              switch (ephemeral.state) {
                case "active":
                  console.log("setting inactive");
                  setGameState(toggleManifestEphemeralityInactive(id));
                  break;
                case "inactive":
                  console.log("setting active");
                  setGameState(toggleManifestEphemeralityActive(id));
                  break;
              }
              if (interval > ephemeral.duration)
                console.warn("we hit the above TODO circumstance", {
                  manifest,
                  timeout: ephemeral.duration - since,
                  interval,
                });
              console.log(
                "TOGGLING",
                manifest,
                "yeah?",
                interval,
                ephemeral,
                ephemeral.duration - since
              );
            })
          );
        })
      )
    )
  );

  const unlockManifest$ = manifest$$.pipe(
    mergeMap((manifest$) =>
      manifest$.pipe(
        tap(({ checkpoint, manifest }) => {
          if (manifest.unlocked) return;
          const config = CONFIG_MANIFESTS[manifest.id];
          if (checkpoint.level >= config.level) {
            console.log("unlocking", checkpoint.id, manifest.id);
            setGameState(unlockManifest(manifest.id));
          }
        })
      )
    )
  );

  return merge(toggleManifestEphemerality$, unlockManifest$);
}
