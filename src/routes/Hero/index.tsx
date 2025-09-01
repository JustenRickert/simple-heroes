import "./index.css";

import { useAtomValue } from "jotai";

import { $SelectedHero } from "../../state/index.ts";
import { HeroStateType } from "../../types.ts";
import { CardQuestsV2 } from "./CardEventsV2.tsx";

function HeroSwitch() {
  const messenger = useAtomValue($SelectedHero);
  switch (messenger.state.type) {
    case HeroStateType.Nothing:
      return (
        <>
          <p>Not doing nothing</p>
          <CardQuestsV2 />
        </>
      );
    // case HeroStateType.Event:
    //   return (
    //     <>
    //       <h3>Details</h3>
    //       <CardMessengerDetailsTable />

    //       <h3>Activity</h3>
    //       <CardMessengerActivity />

    //       <h3>Events</h3>
    //       <CardMessengerEventsTable />

    //       <h3>Chat</h3>
    //       <CardMessengerChatWindow />
    //     </>
    //   );
    // case HeroStateType.Dead:
    //   return (
    //     <>
    //       Dead x_x
    //       <button type="button" onClick={() => console.log("TODO")}>
    //         Accept
    //       </button>
    //     </>
    //   );
  }
}

export function RouteHero() {
  const messenger = useAtomValue($SelectedHero);
  return (
    <div className="route-hero">
      <h2>Hero {messenger.id.slice(10)}</h2>

      <HeroSwitch />
    </div>
  );
}
