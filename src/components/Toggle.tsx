import "./Toggle.css";

import { MouseEvent } from "react";

import { styles } from "../util/styles.ts";

export function Toggle({
  toggled,
  disabled,
  onClick,
}: {
  toggled: boolean;
  disabled: boolean;
  onClick: (e: MouseEvent) => void;
}) {
  return (
    <span
      className={styles("toggle", {
        toggled,
        disabled,
      })}
      onClick={disabled ? undefined : onClick}
    >
      <span className="thumb"></span>
    </span>
  );
}
