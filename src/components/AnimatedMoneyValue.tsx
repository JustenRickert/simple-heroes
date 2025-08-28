import { useEffect, useRef } from "react";
import { invariant } from "../util/invariant.ts";
import { tween } from "../util/tween.ts";

export function AnimatedMoneyValue({ money }: { money: number }) {
  const startingMoney = useRef(money);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const DURATION = 250;
    const span = ref.current;
    invariant(span);

    const oldMoney = Number(span.innerHTML);

    if (oldMoney === money) return;
    const sub = tween(oldMoney, money, DURATION).subscribe((money) => {
      span.innerHTML = String(Math.round(money));
    });
    return () => {
      sub.unsubscribe();
    };
  }, [money]);

  return (
    <>
      $<span ref={ref}>{startingMoney.current}</span>
    </>
  );
}
