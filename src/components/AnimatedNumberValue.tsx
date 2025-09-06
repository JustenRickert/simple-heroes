import { useEffect, useRef } from "react";
import { invariant } from "../util/invariant.ts";
import { tween } from "../util/tween.ts";

export function AnimatedNumberValue({ number }: { number: number }) {
  const startingNumber = useRef(number);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const DURATION_MAX = 250;
    const DURATION_MIN = 1e3 / 15;
    const span = ref.current;
    invariant(span);

    const oldNumber = Number(span.innerHTML);

    if (oldNumber === number) return;
    const duration = Math.min(
      DURATION_MAX,
      Math.abs(number - oldNumber) * DURATION_MIN
    );
    console.log(
      "money animation from %s to %s over %sms",
      oldNumber,
      number,
      duration
    );
    const sub = tween(oldNumber, number, duration).subscribe((money) => {
      span.innerHTML = String(Math.round(money));
    });
    return () => {
      sub.unsubscribe();
    };
  }, [number]);

  return <span ref={ref}>{startingNumber.current}</span>;
}
