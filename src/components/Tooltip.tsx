import "./Tooltip.css";

import { useLayoutEffect, useRef } from "react";

import { invariant } from "../util/invariant.ts";

export function Tooltip({ text }: { text: string }) {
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
    <div className="tooltip-text" ref={ref}>
      {text}
    </div>
  );
}
