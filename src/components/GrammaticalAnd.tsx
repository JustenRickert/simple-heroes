import { JSX, Fragment } from "react";
import { intersperse } from "../util/intersperse.ts";

export function GrammaticalAnd({ words }: { words: JSX.Element[] }) {
  if (words.length === 0) return null;
  if (words.length === 1) return words[0];
  if (words.length === 2)
    return (
      <>
        {words[0]} and {words[1]}
      </>
    );
  return (
    <>
      {intersperse(words.slice(0, -1), <>, </>).map((word, i) => (
        <Fragment key={i}>{word}</Fragment>
      ))}{" "}
      and {words[words.length - 1]}
    </>
  );
}
