import { CardPlayerMessenger } from "./CardPlayerMessenger.tsx";
import { MessengerCardList } from "./MessengerCardList.tsx";

import "./index.css";

export function RouteActivities() {
  return (
    <div className="route-activities">
      <h2>Activities</h2>
      <CardPlayerMessenger />
      <MessengerCardList />
    </div>
  );
}
