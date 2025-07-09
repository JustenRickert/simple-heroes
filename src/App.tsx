import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { memo } from "preact/compat";
import { Fragment } from "preact/jsx-runtime";

import { $Messenger, $MessengerIds, $Messengers } from "./state/index.ts";
import type { MessengerId } from "./types.ts";

const Messenger = memo(function ({ id }: { id: MessengerId }) {
  const [messenger, setMessenger] = useRecoilState($Messenger(id));
  const setMessengers = useSetRecoilState($Messengers);
  return <div>{messenger.id}</div>;
});

export function App() {
  const messengerIds = useRecoilValue($MessengerIds);
  return (
    <div>
      {messengerIds.map((id) => (
        <Fragment key={id}>
          <br />
          <Messenger id={id} />
        </Fragment>
      ))}
    </div>
  );
}
