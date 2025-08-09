import { Observable } from "rxjs";

import { deviationFloat } from "./deviation-float.ts";

export function deviatingTimer(timeout: number, deviation = 0.1) {
  return new Observable((sub) => {
    const then = Date.now();
    const handle = setTimeout(
      () => sub.next(Date.now() - then),
      deviationFloat(timeout, deviation)
    );

    return () => {
      clearTimeout(handle);
    };
  });
}
