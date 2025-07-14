import { Observable } from "rxjs";
import { deviationFloat } from "../../util/deviation-float.ts";

export function deviatingInterval(timeout: number, deviation = 0.1) {
  return new Observable((sub) => {
    let handle: number;
    const go = () => {
      const start = Date.now();
      handle = setTimeout(
        () => {
          sub.next(Date.now() - start);
          go();
        },
        deviationFloat(timeout, deviation)
      );
    };
    go();
    return () => {
      clearTimeout(handle);
    };
  });
}
