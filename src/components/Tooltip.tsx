import "./Tooltip.css";

import { useLayoutEffect, useRef } from "react";

import { invariant } from "../util/invariant.ts";
import { styles } from "../util/styles.ts";

export function Tooltip({
  text,
  direction = "top",
}: {
  text: string;
  direction?: "right" | "top";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    invariant(ref.current && ref.current.parentElement);
    const parent = ref.current.parentElement;
    parent.classList.add("tooltip");
    return () => {
      parent.classList.remove("tooltip");
    };
  }, []);
  return (
    <div
      className={styles("tooltip-text", {
        right: direction === "right",
      })}
      ref={ref}
    >
      {text}
    </div>
  );
}
