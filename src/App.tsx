import { Stack, Tabs } from "@mantine/core";

import { RouteCheckpoints } from "./components/RouteCheckpoints/index.tsx";
import { GameStats } from "./components/GameStats.tsx";
import { RouteMessengers } from "./components/RouteMessengers/index.tsx";
import { Notifications } from "./components/Notifications/index.tsx";
import { Page } from "./types.ts";

export function Route() {
  return (
    <Tabs
      display="flex"
      style={{
        flexDirection: "column",
      }}
      h="100%"
      keepMounted={false}
      defaultValue={Page.Messengers}
    >
      <Tabs.List>
        <Tabs.Tab value={Page.Messengers}>Messengers</Tabs.Tab>
        <Tabs.Tab value={Page.Checkpoints}>Checkpoints</Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel flex={1} value={Page.Messengers}>
        <RouteMessengers />
      </Tabs.Panel>

      <Tabs.Panel flex={1} value={Page.Checkpoints}>
        <RouteCheckpoints />
      </Tabs.Panel>
    </Tabs>
  );
}

export function App() {
  return (
    <Stack>
      <Notifications />
      <GameStats />
      <Route />
    </Stack>
  );
}
