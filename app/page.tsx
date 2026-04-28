"use client"

import { useState } from "react"
import { AppShell } from "@/components/crisis/app-shell"
import { ControlDashboard } from "@/components/crisis/control-dashboard"
import { GuestView } from "@/components/crisis/guest-view"
import { StaffView } from "@/components/crisis/staff-view"
import { SetupView } from "@/components/crisis/setup-view"

export type ScreenKey = "dashboard" | "guest" | "staff" | "setup"

export default function Page() {
  const [screen, setScreen] = useState<ScreenKey>("dashboard")

  return (
    <AppShell active={screen} onChange={setScreen}>
      {screen === "dashboard" && <ControlDashboard />}
      {screen === "guest" && <GuestView />}
      {screen === "staff" && <StaffView />}
      {screen === "setup" && <SetupView />}
    </AppShell>
  )
}
