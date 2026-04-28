"use client"

import type { ReactNode } from "react"
import type { ScreenKey } from "@/app/page"
import { cn } from "@/lib/utils"
import { LayoutGrid, User, Users, Settings } from "lucide-react"

const NAV: { key: ScreenKey; label: string; icon: typeof LayoutGrid }[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { key: "guest", label: "Guest", icon: User },
  { key: "staff", label: "Staff", icon: Users },
  { key: "setup", label: "Setup", icon: Settings },
]

export function AppShell({
  active,
  onChange,
  children,
}: {
  active: ScreenKey
  onChange: (s: ScreenKey) => void
  children: ReactNode
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        {/* Desktop sidebar (≥1024) — 200px full labels.
            Tablet (768–1023) — 56px icon rail with tooltip on hover */}
        <aside
          className={cn(
            "hidden md:flex flex-col border-r border-border bg-sidebar shrink-0",
            "md:w-14 lg:w-[200px]",
          )}
          aria-label="Primary navigation"
        >
          {/* Brand */}
          <div className="flex items-center gap-2 px-3 lg:px-4 h-14 border-b border-border">
            <div className="flex h-7 w-7 items-center justify-center bg-crisis shrink-0">
              <span className="font-mono text-[11px] font-bold text-crisis-foreground tracking-tight">
                SOS
              </span>
            </div>
            <div className="hidden lg:flex flex-col leading-tight min-w-0">
              <span className="text-[13px] font-semibold truncate">Crisis SOS</span>
              <span className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase truncate">
                Grand Meridian
              </span>
            </div>
          </div>

          <nav className="flex-1 py-2">
            <div className="hidden lg:block px-4 pb-1.5 pt-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Console
              </span>
            </div>
            <ul className="flex flex-col gap-0.5 px-1.5 lg:px-2">
              {NAV.map((item) => {
                const Icon = item.icon
                const isActive = item.key === active
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      onClick={() => onChange(item.key)}
                      title={item.label}
                      className={cn(
                        "group relative w-full flex items-center gap-2.5 rounded-sm h-10 lg:h-9 px-2 lg:px-2.5 text-[13px] transition-colors",
                        "justify-center lg:justify-start",
                        isActive
                          ? "bg-crisis/10 text-crisis"
                          : "text-muted-foreground hover:bg-surface-2 hover:text-foreground",
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {isActive && (
                        <span
                          className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-crisis"
                          aria-hidden
                        />
                      )}
                      <Icon className="h-4 w-4 shrink-0" aria-hidden />
                      <span className="hidden lg:inline truncate">{item.label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Footer status */}
          <div className="border-t border-border p-2 lg:p-3">
            <div className="hidden lg:block">
              <div className="flex items-center gap-2 mb-1">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 rounded-full bg-crisis animate-ping opacity-75" />
                  <span className="relative h-2 w-2 rounded-full bg-crisis" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-crisis font-medium">
                  Crisis active
                </span>
              </div>
              <p className="font-mono text-[11px] text-muted-foreground">FIRE · FLOOR 3</p>
            </div>
            <div className="lg:hidden flex justify-center">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-crisis animate-ping opacity-75" />
                <span className="relative h-2 w-2 rounded-full bg-crisis" />
              </span>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 min-w-0 pb-safe-nav md:pb-0">
          {children}
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav
        className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        aria-label="Primary navigation"
      >
        <ul className="grid grid-cols-4">
          {NAV.map((item) => {
            const Icon = item.icon
            const isActive = item.key === active
            return (
              <li key={item.key}>
                <button
                  type="button"
                  onClick={() => onChange(item.key)}
                  className={cn(
                    "relative w-full h-14 flex flex-col items-center justify-center gap-0.5 transition-colors",
                    isActive
                      ? "text-crisis"
                      : "text-muted-foreground active:bg-surface-2",
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {isActive && (
                    <span
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-[2px] bg-crisis"
                      aria-hidden
                    />
                  )}
                  <Icon className="h-5 w-5" aria-hidden />
                  <span className="font-mono text-[10px] uppercase tracking-wider">
                    {item.label}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
