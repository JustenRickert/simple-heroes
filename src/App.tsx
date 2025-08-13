import { useAtomValue } from "jotai";

import { $Money, setGameState } from "./state/index.ts";
import { incrementMoney } from "./state/reducers/increment-money.ts";

// function RouteNav() {
//   const ui = useAtomValue($Ui);
//   const routes = [RouteId.Messengers, RouteId.Places];
//   return (
//     <nav className="route-nav">
//       {routes.map((routeId) => (
//         <a
//           tabIndex={0}
//           className={styles({
//             selected: ui.routeId === routeId,
//           })}
//           key={routeId}
//           onClick={() =>
//             setGameState(
//               updateUi({
//                 routeId,
//               })
//             )
//           }
//         >
//           {routeId}
//         </a>
//       ))}
//     </nav>
//   );
// }

// function Route() {
//   const ui = useAtomValue($Ui);
//   switch (ui.routeId) {
//     case RouteId.Messengers:
//       return <MessengersRoute />;
//     case RouteId.Places:
//       return <PlacesRoute />;
//   }
// }

export function Money() {
  const money = useAtomValue($Money);
  return (
    <div className="header-stats">
      <p>${money}</p>
      <button type="button" onClick={() => setGameState(incrementMoney(1))}>
        More
      </button>
    </div>
  );
}

export function App() {
  return (
    <>
      <header>
        <div>
          <h1>The Game</h1>
        </div>
      </header>
      <div>
        <Money />
      </div>
    </>
  );
}
