"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import {
  AlertTriangle,
  DoorClosed,
  ShieldCheck,
  LifeBuoy,
  CheckCircle2,
  Radio,
  Users,
  Flame,
} from "lucide-react"

function fmtTimer(totalSec: number) {
  const h = Math.floor(totalSec / 3600)
  const m = Math.floor((totalSec % 3600) / 60)
  const s = totalSec % 60
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
}

type Action = "clear" | "safe" | "backup" | "done"

function StaffPanel() {
  const [elapsed, setElapsed] = useState(272)
  const [eta, setEta] = useState(150) // 2:30
  const [done, setDone] = useState<Set<Action>>(new Set())

  useEffect(() => {
    const t = setInterval(() => setElapsed((v) => v + 1), 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const t = setInterval(() => setEta((v) => Math.max(0, v - 1)), 1000)
    return () => clearInterval(t)
  }, [])

  const tap = (a: Action) =>
    setDone((prev) => {
      const next = new Set(prev)
      if (!next.has(a)) next.add(a)
      return next
    })

  return (
    <div className="flex flex-col w-full bg-card">
      {/* Sticky crisis header */}
      <div className="sticky top-0 z-10 bg-crisis text-crisis-foreground px-4 py-3 border-b border-black/30">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-crisis-foreground animate-ping opacity-60" />
            <span className="relative h-2 w-2 rounded-full bg-crisis-foreground" />
          </span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
            Active Crisis · Fire F3
          </span>
          <span className="ml-auto font-mono text-[12px] font-semibold tabular-nums">
            {fmtTimer(elapsed)}
          </span>
        </div>
      </div>

      {/* PROCEED TO ROOM */}
      <div className="px-4 py-4 border-b border-border">
        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Proceed to room
        </div>
        <div className="flex items-baseline gap-3 mt-1 flex-wrap">
          <span className="font-mono text-[48px] sm:text-[56px] leading-none font-semibold tabular-nums text-foreground">
            318
          </span>
          <span className="font-mono text-[12px] uppercase tracking-wider text-muted-foreground">
            Floor 3 · East Wing
          </span>
        </div>
        <div className="flex items-center gap-2 mt-2 text-[12px] text-muted-foreground">
          <span className="font-mono uppercase tracking-wider">Your ETA</span>
          <span className="font-mono tabular-nums text-warn">
            {Math.floor(eta / 60)}:{String(eta % 60).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Hazard banner */}
      <div className="px-4 py-3 border-b border-border bg-warn/10">
        <div className="flex items-start gap-2">
          <AlertTriangle className="h-4 w-4 text-warn shrink-0 mt-0.5" aria-hidden />
          <div className="flex-1 min-w-0">
            <div className="text-[12px] font-mono uppercase tracking-wider text-warn">Hazard</div>
            <div className="text-[13px] mt-0.5 leading-snug">
              Smoke in corridor near room 318. Stairwell B has rising smoke density — use stairwell A.
            </div>
          </div>
        </div>
      </div>

      {/* Victim tags */}
      <div className="px-4 py-3 border-b border-border">
        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground mb-2">
          Guest profile
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { l: "Elderly · 78yo", t: "warn" as const },
            { l: "Mobility aid", t: "warn" as const },
            { l: "1 occupant", t: "info" as const },
            { l: "No SMS reply", t: "crisis" as const },
          ].map((tag) => (
            <span
              key={tag.l}
              className={cn(
                "font-mono text-[10px] uppercase tracking-wider px-2 py-1 border",
                tag.t === "crisis"
                  ? "border-crisis/50 text-crisis bg-crisis/10"
                  : tag.t === "warn"
                  ? "border-warn/50 text-warn bg-warn/10"
                  : "border-info/50 text-info bg-info/10",
              )}
            >
              {tag.l}
            </span>
          ))}
        </div>
      </div>

      {/* Meta grid */}
      <dl className="border-b border-border grid grid-cols-1 min-[380px]:grid-cols-2 gap-px bg-border">
        <Cell label="Guest" value="R. Okafor" />
        <Cell label="Room key" value="Master · 0019" mono />
        <Cell label="Best route" value="Stair A · 41 m" />
        <Cell label="Backup channel" value="Radio CH2" mono />
      </dl>

      {/* Radio strip */}
      <button
        type="button"
        className="w-full min-h-[44px] px-4 py-3 border-b border-border bg-surface-2 flex items-center gap-3 text-left hover:bg-surface-2/60"
      >
        <Radio className="h-4 w-4 text-info shrink-0" aria-hidden />
        <div className="flex-1 min-w-0">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Radio
          </div>
          <div className="text-[13px] truncate">
            <span className="font-mono">CH2</span> · Diaz, Park, Alvarez online
          </div>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-info">Listen</span>
      </button>

      {/* Backup strip */}
      <button
        type="button"
        className="w-full min-h-[44px] px-4 py-3 border-b border-border bg-surface-2 flex items-center gap-3 text-left hover:bg-surface-2/60"
      >
        <Users className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden />
        <div className="flex-1 min-w-0">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Backup
          </div>
          <div className="text-[13px] truncate">M. Diaz dispatched · ETA 1:50</div>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Call</span>
      </button>

      {/* Action buttons */}
      <div className="p-4 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
        <ActionButton
          label="Door cleared"
          icon={DoorClosed}
          tone="info"
          done={done.has("clear")}
          onClick={() => tap("clear")}
        />
        <ActionButton
          label="Guest safe"
          icon={ShieldCheck}
          tone="safe"
          done={done.has("safe")}
          onClick={() => tap("safe")}
        />
        <ActionButton
          label="Need backup"
          icon={LifeBuoy}
          tone="warn"
          done={done.has("backup")}
          onClick={() => tap("backup")}
        />
        <ActionButton
          label="Task done"
          icon={CheckCircle2}
          tone="crisis"
          done={done.has("done")}
          onClick={() => tap("done")}
        />
      </div>

      {/* Footer */}
      <div className="px-4 pb-5 text-center">
        <p className="font-mono text-[11px] text-muted-foreground tracking-wider uppercase leading-relaxed">
          Task #T-0214 · Manager · Alvarez
        </p>
        <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">
          If door is hot, do not enter. Call backup and report.
        </p>
      </div>
    </div>
  )
}

function ActionButton({
  label,
  icon: Icon,
  tone,
  done,
  onClick,
}: {
  label: string
  icon: typeof Radio
  tone: "info" | "safe" | "warn" | "crisis"
  done: boolean
  onClick: () => void
}) {
  const toneCls = done
    ? "bg-safe/15 border-safe/50 text-safe"
    : tone === "crisis"
    ? "bg-crisis text-crisis-foreground border-crisis hover:bg-crisis/90"
    : tone === "warn"
    ? "bg-surface-2 border-warn/40 text-warn hover:bg-warn/10"
    : tone === "safe"
    ? "bg-surface-2 border-safe/40 text-safe hover:bg-safe/10"
    : "bg-surface-2 border-info/40 text-info hover:bg-info/10"

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={done}
      className={cn(
        "min-h-[64px] border flex items-center justify-center gap-2 transition-colors disabled:cursor-default",
        toneCls,
      )}
    >
      {done ? (
        <CheckCircle2 className="h-5 w-5" aria-hidden />
      ) : (
        <Icon className="h-6 w-6" aria-hidden />
      )}
      <span className="font-mono text-[14px] font-bold uppercase tracking-wider">
        {done ? "Confirmed" : label}
      </span>
    </button>
  )
}

function Cell({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="bg-card px-4 py-3">
      <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className={cn("text-[13px] mt-0.5 truncate", mono && "font-mono tabular-nums")}>{value}</div>
    </div>
  )
}

export function StaffView() {
  return (
    <div className="min-h-screen bg-background">
      {/* Mobile: full screen — no card.
          Tablet: 500px. Desktop: 380px card centered. */}
      <div className="md:flex md:items-start md:justify-center md:py-8 lg:py-12">
        <div className="w-full md:w-[500px] lg:w-[380px] md:border md:border-border">
          <StaffPanel />
        </div>
      </div>

      <div className="hidden md:flex items-center justify-center gap-2 mt-4 mb-8 text-muted-foreground">
        <Flame className="h-3 w-3 text-crisis" aria-hidden />
        <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
          Staff field view · Field-tested
        </span>
      </div>
    </div>
  )
}
