import { render } from "preact";
import { RecoilRoot } from "recoil";

import { App } from "./app.tsx";
import { effects } from "./state/effects.ts";

import "./index.css";

render(
  <RecoilRoot>
    <App />
  </RecoilRoot>,
  document.getElementById("app") as HTMLElement
);

const dispose = effects();

// TODO does this work ?
window.addEventListener("beforeunload", () => {
  dispose();
});
