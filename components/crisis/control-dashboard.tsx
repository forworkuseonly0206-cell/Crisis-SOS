"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import {
  Send,
  Sparkles,
  X,
  Flame,
  Shield,
  Activity,
  Building2,
  ChevronDown,
  ChevronUp,
  ArrowRight,
} from "lucide-react"

/* ------------------------------ helpers ------------------------------ */

function fmtTimer(totalSec: number) {
  const h = Math.floor(totalSec / 3600)
  const m = Math.floor((totalSec % 3600) / 60)
  const s = totalSec % 60
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
}

/* ============================== Topbar ============================== */

function CrisisTopBar({ elapsed }: { elapsed: number }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="bg-crisis text-crisis-foreground border-b border-border">
      {/* Desktop / tablet single line */}
      <div className="hidden sm:flex items-center gap-4 px-4 lg:px-6 h-12">
        <span className="relative flex h-2.5 w-2.5 shrink-0">
          <span className="absolute inset-0 rounded-full bg-crisis-foreground animate-ping opacity-60" />
          <span className="relative h-2.5 w-2.5 rounded-full bg-crisis-foreground" />
        </span>
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] shrink-0">
          Active Crisis
        </span>
        <span className="h-4 w-px bg-crisis-foreground/30 shrink-0" aria-hidden />
        <span className="text-[13px] font-medium truncate min-w-0">
          Fire alarm — Floor 3, East Wing · Smoke detected rooms 312, 314, 318
        </span>
        <span className="ml-auto flex items-center gap-2 shrink-0">
          <span className="font-mono text-[10px] uppercase tracking-wider opacity-80">Elapsed</span>
          <span className="font-mono text-[14px] font-semibold tabular-nums">{fmtTimer(elapsed)}</span>
        </span>
      </div>

      {/* Mobile two lines, tap to expand */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="sm:hidden w-full text-left px-4 py-2.5"
      >
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inset-0 rounded-full bg-crisis-foreground animate-ping opacity-60" />
            <span className="relative h-2 w-2 rounded-full bg-crisis-foreground" />
          </span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">Active Crisis</span>
          <span className="ml-auto font-mono text-[13px] font-semibold tabular-nums">{fmtTimer(elapsed)}</span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5 opacity-80" aria-hidden />
          ) : (
            <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden />
          )}
        </div>
        <p className={cn("text-[12px] leading-snug mt-1", expanded ? "" : "truncate")}>
          Fire alarm — Floor 3, East Wing · Smoke detected rooms 312, 314, 318
        </p>
      </button>
    </div>
  )
}

/* ============================== Stats ============================== */

function StatCard({
  label,
  value,
  sub,
  tone,
}: {
  label: string
  value: ReactNode
  sub: string
  tone?: "default" | "crisis" | "warn" | "safe"
}) {
  const toneClass =
    tone === "crisis"
      ? "text-crisis"
      : tone === "warn"
      ? "text-warn"
      : tone === "safe"
      ? "text-safe"
      : "text-foreground"
  return (
    <div className="bg-card border border-border p-3 sm:p-4">
      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{label}</div>
      <div
        className={cn(
          "font-mono font-semibold tabular-nums leading-none mt-2",
          "text-[26px] sm:text-[32px] lg:text-[36px]",
          toneClass,
        )}
      >
        {value}
      </div>
      <div className="font-mono text-[10px] text-muted-foreground mt-2 truncate">{sub}</div>
    </div>
  )
}

function StatsRow({ safe, unaccounted }: { safe: number; unaccounted: number }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 px-3 sm:px-4 lg:px-6 mt-3">
      <StatCard label="Total Guests" value="142" sub="Checked-in tonight" />
      <StatCard label="Confirmed Safe" value={safe} sub="Auto-tally · live" tone="safe" />
      <StatCard label="Needs Help" value="8" sub="Tagged on guest app" tone="crisis" />
      <StatCard label="Unaccounted" value={unaccounted} sub="No response yet" tone="warn" />
    </div>
  )
}

/* ============================ Building SVG =========================== */

function BuildingSvg() {
  // 10 floors, F3 active. Render top→bottom.
  const floors = Array.from({ length: 10 }, (_, i) => 10 - i)
  return (
    <svg
      viewBox="0 0 240 360"
      className="w-full h-auto"
      role="img"
      aria-label="Building cross-section, fire on floor 3"
    >
      <polygon points="20,30 220,30 200,18 40,18" fill="#18181b" stroke="#2a2a2e" />
      {floors.map((num, idx) => {
        const y = 30 + idx * 30
        const isCrisis = num === 3
        return (
          <g key={num}>
            <rect
              x="20"
              y={y}
              width="200"
              height="30"
              fill={isCrisis ? "#1a0805" : "#111113"}
              stroke="#2a2a2e"
            />
            {isCrisis && (
              <rect x="20" y={y} width="200" height="30" fill="#cc2200" opacity="0.18">
                <animate attributeName="opacity" values="0.10;0.32;0.10" dur="1.4s" repeatCount="indefinite" />
              </rect>
            )}
            {[0, 1, 2, 3, 4, 5].map((w) => (
              <rect
                key={w}
                x={32 + w * 30}
                y={y + 8}
                width="14"
                height="14"
                fill={isCrisis ? "#cc2200" : "#2a2a2e"}
                opacity={isCrisis ? "0.7" : "0.5"}
              />
            ))}
            <text
              x="14"
              y={y + 19}
              fill="#8a8a92"
              fontSize="9"
              fontFamily="ui-monospace, monospace"
              textAnchor="end"
            >
              F{num}
            </text>
          </g>
        )
      })}

      {/* Smoke */}
      <g opacity="0.55">
        <circle cx="80" cy="195" r="10" fill="#3a3a3e">
          <animate attributeName="cy" values="195;185;195" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="100" cy="200" r="8" fill="#4a4a4e">
          <animate attributeName="cy" values="200;188;200" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="125" cy="198" r="11" fill="#3a3a3e">
          <animate attributeName="cy" values="198;186;198" dur="3.2s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* Evacuation arrow */}
      <g stroke="#00aa44" strokeWidth="1.5" fill="none">
        <line x1="232" y1="60" x2="232" y2="320" strokeDasharray="3 3" />
        <polygon points="228,318 236,318 232,326" fill="#00aa44" />
      </g>

      {/* Exits */}
      <rect x="40" y="328" width="36" height="14" fill="#00aa44" />
      <text x="58" y="338" textAnchor="middle" fill="#0a0a0b" fontSize="9" fontFamily="ui-monospace, monospace" fontWeight="700">
        EXIT
      </text>
      <rect x="164" y="328" width="36" height="14" fill="#00aa44" />
      <text x="182" y="338" textAnchor="middle" fill="#0a0a0b" fontSize="9" fontFamily="ui-monospace, monospace" fontWeight="700">
        EXIT
      </text>
    </svg>
  )
}

function BuildingPanel() {
  return (
    <div className="bg-card border border-border p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Building2 className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Building Map
          </span>
        </div>
        <span className="font-mono text-[10px] text-crisis tracking-wider uppercase">F3 · Active</span>
      </div>
      <div className="max-w-[260px] mx-auto">
        <BuildingSvg />
      </div>
      <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-border">
        <Legend color="bg-crisis" label="Fire" />
        <Legend color="bg-safe" label="Egress" />
        <Legend color="bg-muted-foreground/40" label="Smoke" />
      </div>
    </div>
  )
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className={cn("h-2 w-2 rounded-sm shrink-0", color)} />
      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
  )
}

/* =========================== Predictive AI =========================== */

function PredictiveAI() {
  const items = [
    { label: "Smoke spread to Floor 4", confidence: 87, eta: "4 min", tone: "crisis" as const },
    { label: "Stairwell B obstruction", confidence: 72, eta: "6 min", tone: "warn" as const },
    { label: "Power loss to East riser", confidence: 63, eta: "8 min", tone: "warn" as const },
  ]
  return (
    <div className="bg-card border border-border p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-info" aria-hidden />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Predictive AI
          </span>
        </div>
        <span className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase">Gemini 1.5</span>
      </div>

      <ul className="flex flex-col gap-3.5">
        {items.map((it) => (
          <li key={it.label}>
            <div className="flex items-baseline justify-between mb-1.5 gap-2">
              <span className="text-[13px] text-foreground truncate">{it.label}</span>
              <span className="font-mono text-[11px] text-muted-foreground tabular-nums shrink-0">
                {it.confidence}%
              </span>
            </div>
            <div className="h-1.5 w-full bg-surface-2 overflow-hidden rounded-sm">
              <div
                className={cn("h-full", it.tone === "crisis" ? "bg-crisis" : "bg-warn")}
                style={{ width: `${it.confidence}%` }}
              />
            </div>
            <div className="flex items-center gap-1 mt-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">ETA</span>
              <span className="font-mono text-[10px] tabular-nums text-foreground">{it.eta}</span>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 pt-3 border-t border-border flex items-center gap-2 text-[11px] text-muted-foreground">
        <Shield className="h-3 w-3" aria-hidden />
        <span>Suggesting Phase II evacuation of F4–F6.</span>
      </div>
    </div>
  )
}

/* =========================== Heatmap + Tasks ========================= */

type RoomStatus = "safe" | "help" | "unknown" | "danger"
type Room = {
  id: string
  floor: number
  status: RoomStatus
  guest: string
  staff?: string
  flags?: string[]
}

function buildRooms(): Room[] {
  const rooms: Room[] = []
  const guests = ["A. Patel", "M. Chen", "R. Okafor", "L. Garcia", "K. Tanaka", "S. Müller", "D. Park"]
  const staff = ["Alvarez", "Diaz", "Park", "Nguyen"]
  for (let f = 1; f <= 10; f++) {
    const count = f === 3 ? 18 : 14
    for (let i = 1; i <= count; i++) {
      const num = `${f}${String(i).padStart(2, "0")}`
      let status: RoomStatus = "safe"
      if (f === 3) status = i % 4 === 0 ? "help" : i % 3 === 0 ? "danger" : "unknown"
      else if (f === 4) status = i % 5 === 0 ? "unknown" : i % 7 === 0 ? "help" : "safe"
      else if (f === 7) status = i % 6 === 0 ? "help" : "safe"
      else status = i % 9 === 0 ? "unknown" : "safe"
      rooms.push({
        id: num,
        floor: f,
        status,
        guest: guests[(f * 7 + i) % guests.length],
        staff: status !== "safe" ? staff[(f + i) % staff.length] : undefined,
        flags: i === 3 ? ["mobility"] : i === 7 ? ["elderly"] : undefined,
      })
    }
  }
  return rooms
}

function statusToColor(status: RoomStatus) {
  switch (status) {
    case "safe":
      return "bg-safe/80 hover:bg-safe"
    case "help":
      return "bg-crisis hover:bg-crisis/90"
    case "danger":
      return "bg-crisis/60 hover:bg-crisis/80"
    case "unknown":
      return "bg-warn/70 hover:bg-warn"
  }
}

function statusLabel(status: RoomStatus) {
  return { safe: "Safe", help: "Needs help", danger: "In danger zone", unknown: "Unaccounted" }[status]
}

type HeatFilter = "all" | "danger" | "help"

function HeatmapPanel({ rooms, onSelect }: { rooms: Room[]; onSelect: (r: Room) => void }) {
  const [filter, setFilter] = useState<HeatFilter>("all")
  const counts = useMemo(
    () => ({
      all: rooms.length,
      danger: rooms.filter((r) => r.status === "danger" || r.status === "help").length,
      help: rooms.filter((r) => r.status === "help").length,
    }),
    [rooms],
  )
  const floors = useMemo(() => {
    const groups = new Map<number, Room[]>()
    for (const r of rooms) {
      if (!groups.has(r.floor)) groups.set(r.floor, [])
      groups.get(r.floor)!.push(r)
    }
    return Array.from(groups.entries()).sort((a, b) => b[0] - a[0])
  }, [rooms])

  const filterRoom = (r: Room) => {
    if (filter === "all") return true
    if (filter === "help") return r.status === "help"
    return r.status === "danger" || r.status === "help"
  }

  return (
    <div className="bg-card border border-border flex flex-col min-h-0">
      <div className="flex items-center justify-between px-3 sm:px-4 h-11 border-b border-border shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Activity className="h-3.5 w-3.5 text-muted-foreground shrink-0" aria-hidden />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground truncate">
            Floor Heatmap
          </span>
        </div>
        <span className="font-mono text-[10px] text-muted-foreground tabular-nums">{rooms.length} rooms</span>
      </div>

      {/* Filter tabs */}
      <div className="px-3 sm:px-4 py-2 border-b border-border shrink-0">
        <div className="grid grid-cols-3 gap-1">
          {(
            [
              { k: "all", l: "All", c: counts.all },
              { k: "danger", l: "Danger", c: counts.danger },
              { k: "help", l: "Needs help", c: counts.help },
            ] as { k: HeatFilter; l: string; c: number }[]
          ).map((t) => (
            <button
              key={t.k}
              type="button"
              onClick={() => setFilter(t.k)}
              className={cn(
                "h-9 px-2 sm:px-3 text-[12px] border transition-colors flex items-center justify-center gap-1.5 min-w-0",
                filter === t.k
                  ? "border-crisis bg-crisis/10 text-crisis"
                  : "border-border bg-surface-2 text-muted-foreground hover:text-foreground",
              )}
              aria-pressed={filter === t.k}
            >
              <span className="truncate">{t.l}</span>
              <span className="font-mono text-[10px] tabular-nums opacity-80">{t.c}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-3 sm:px-4 py-3 max-h-[360px] sm:max-h-[420px] lg:max-h-[480px] overflow-y-auto scroll-touch">
        <ul className="flex flex-col gap-3">
          {floors.map(([floor, fRooms]) => {
            const visible = fRooms.filter(filterRoom)
            const dim = visible.length === 0
            return (
              <li key={floor} className={cn(dim && "opacity-30")}>
                <div className="flex items-baseline gap-2 mb-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Floor {floor}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground tabular-nums">{fRooms.length}</span>
                  {floor === 3 && (
                    <span className="font-mono text-[9px] uppercase tracking-wider text-crisis bg-crisis/10 border border-crisis/40 px-1.5 py-0.5">
                      Active
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-1">
                  {fRooms.map((r) => {
                    const matches = filterRoom(r)
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => onSelect(r)}
                        title={`${r.id} · ${statusLabel(r.status)}`}
                        className={cn(
                          "shrink-0 transition-all border border-black/30 flex items-center justify-center",
                          "h-[22px] w-[22px] sm:h-[26px] sm:w-[26px] lg:h-[28px] lg:w-[28px]",
                          statusToColor(r.status),
                          !matches && "opacity-25",
                          r.status === "help" && "animate-pulse",
                        )}
                      >
                        <span className="font-mono text-[8px] sm:text-[9px] text-background/95 leading-none">
                          {r.id.slice(-2)}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="px-3 sm:px-4 py-2.5 border-t border-border flex items-center gap-3 sm:gap-4 flex-wrap shrink-0">
        <Legend color="bg-safe/80" label="Safe" />
        <Legend color="bg-warn/70" label="Unaccounted" />
        <Legend color="bg-crisis" label="Needs help" />
      </div>
    </div>
  )
}

/* ============================== Tasks ============================== */

type Task = {
  id: string
  title: string
  detail: string
  staff: string
  priority: "P1" | "P2" | "P3"
  eta: number
}

function TasksPanel({ tasks }: { tasks: Task[] }) {
  const [completed, setCompleted] = useState<Set<string>>(new Set())
  return (
    <div className="bg-card border border-border flex flex-col min-h-0">
      <div className="flex items-center justify-between px-3 sm:px-4 h-11 border-b border-border shrink-0">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Staff Tasks
        </span>
        <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
          {tasks.length - completed.size}/{tasks.length}
        </span>
      </div>
      <ul className="max-h-[360px] sm:max-h-[420px] lg:max-h-[480px] overflow-y-auto scroll-touch divide-y divide-border">
        {tasks.map((t) => {
          const done = completed.has(t.id)
          return (
            <li key={t.id} className="px-3 sm:px-4 py-3 flex items-start gap-3">
              <span
                className={cn(
                  "font-mono text-[10px] uppercase tracking-wider shrink-0 px-1.5 py-0.5 border",
                  t.priority === "P1"
                    ? "border-crisis/50 text-crisis bg-crisis/10"
                    : t.priority === "P2"
                    ? "border-warn/50 text-warn bg-warn/10"
                    : "border-border text-muted-foreground bg-surface-2",
                )}
              >
                {t.priority}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className={cn("text-[13px] font-medium truncate", done && "line-through text-muted-foreground")}>
                    {t.title}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                    {Math.floor(t.eta / 60)}:{String(t.eta % 60).padStart(2, "0")}
                  </span>
                </div>
                <p className="text-[12px] text-muted-foreground leading-snug mt-0.5">{t.detail}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {t.staff}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setCompleted((prev) => {
                    const next = new Set(prev)
                    if (next.has(t.id)) next.delete(t.id)
                    else next.add(t.id)
                    return next
                  })
                }
                className={cn(
                  "shrink-0 h-9 min-w-[44px] px-2 border text-[11px] font-mono uppercase tracking-wider transition-colors",
                  done
                    ? "border-safe/50 text-safe bg-safe/10"
                    : "border-border text-muted-foreground hover:text-foreground hover:bg-surface-2",
                )}
              >
                {done ? "Done" : "Ack"}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/* ============================ AI Feed =============================== */

type FeedItem = { id: string; ts: string; text: string; tone: "info" | "crisis" | "warn" }

const SEED_FEED: FeedItem[] = [
  { id: "f1", ts: "00:04:18", text: "Sprinklers activated, room 314.", tone: "info" },
  { id: "f2", ts: "00:03:52", text: "Guest 712 reported 'I am safe'.", tone: "info" },
  { id: "f3", ts: "00:03:31", text: "Stairwell B smoke density rising.", tone: "warn" },
  { id: "f4", ts: "00:03:02", text: "FDNY ladder 23 acknowledged dispatch.", tone: "info" },
  { id: "f5", ts: "00:02:40", text: "Guest 318 silent for 90s — flagged.", tone: "crisis" },
  { id: "f6", ts: "00:02:11", text: "Elevator A locked to lobby.", tone: "info" },
]

const NEW_FEED_POOL: Omit<FeedItem, "id" | "ts">[] = [
  { text: "Guest 1102 confirmed safe via app.", tone: "info" },
  { text: "Smoke detected entering F4 corridor.", tone: "warn" },
  { text: "Staff Diaz at room 318 — door blocked.", tone: "crisis" },
  { text: "EMS Unit 7 arrived on scene.", tone: "info" },
  { text: "Power switched to backup riser.", tone: "info" },
  { text: "Guest 506 'mobility-impaired' — assistance dispatched.", tone: "warn" },
]

function AIFeed() {
  const [items, setItems] = useState<FeedItem[]>(SEED_FEED)
  const [showAll, setShowAll] = useState(false)
  const counter = useRef(100)

  useEffect(() => {
    const t = setInterval(() => {
      const pick = NEW_FEED_POOL[Math.floor(Math.random() * NEW_FEED_POOL.length)]
      const id = `n${counter.current++}`
      const now = new Date()
      const ts = `00:${String(Math.floor(now.getSeconds() / 6)).padStart(2, "0")}:${String(now.getSeconds() % 60).padStart(2, "0")}`
      setItems((prev) => [{ id, ts, ...pick }, ...prev].slice(0, 30))
    }, 7000)
    return () => clearInterval(t)
  }, [])

  const visible = showAll ? items : items.slice(0, 4)

  return (
    <div className="bg-card border border-border">
      <div className="flex items-center justify-between px-3 sm:px-4 h-11 border-b border-border">
        <div className="flex items-center gap-2">
          <Activity className="h-3.5 w-3.5 text-info" aria-hidden />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">AI Feed</span>
        </div>
        <span className="font-mono text-[10px] text-muted-foreground tabular-nums">{items.length} events</span>
      </div>
      <ul className="divide-y divide-border">
        {visible.map((it) => (
          <li
            key={it.id}
            className="px-3 sm:px-4 py-2.5 flex items-start gap-3 animate-in fade-in slide-in-from-top-1 duration-300"
          >
            <span className="font-mono text-[10px] tabular-nums text-muted-foreground shrink-0 mt-0.5">{it.ts}</span>
            <span
              className={cn(
                "h-1.5 w-1.5 mt-1.5 shrink-0 rounded-full",
                it.tone === "crisis" ? "bg-crisis" : it.tone === "warn" ? "bg-warn" : "bg-info",
              )}
            />
            <span className="text-[13px] leading-snug">{it.text}</span>
          </li>
        ))}
      </ul>
      {items.length > 4 && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="md:hidden w-full h-11 border-t border-border font-mono text-[11px] uppercase tracking-wider text-muted-foreground hover:text-foreground hover:bg-surface-2"
        >
          {showAll ? "Collapse" : `View all (${items.length})`}
        </button>
      )}
    </div>
  )
}

/* =========================== Gemini Query =========================== */

function GeminiQuery() {
  const [q, setQ] = useState("")
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState<string | null>(null)

  async function ask(e: React.FormEvent) {
    e.preventDefault()
    if (!q.trim() || loading) return
    setLoading(true)
    setResponse(null)
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system:
            "You are the AI crisis coordinator for Crisis SOS at the Grand Meridian Hotel. Active fire on Floor 3. 142 guests, 67 safe, 8 need help. Answer in 2-3 sentences with actionable recommendations.",
          messages: [{ role: "user", content: q }],
        }),
      })
      if (!res.ok) throw new Error("api_error")
      const json = await res.json()
      const text =
        json?.content?.[0]?.text ??
        "AI analysis unavailable. In production, Gemini 1.5 Pro provides real-time tactical recommendations."
      setResponse(text)
    } catch {
      setResponse(
        "AI analysis unavailable. In production, Gemini 1.5 Pro provides real-time tactical recommendations.",
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-card border border-border">
      <div className="flex items-center justify-between px-3 sm:px-4 h-11 border-b border-border">
        <div className="flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-info" aria-hidden />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Ask Gemini</span>
        </div>
        <span className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase">
          claude-sonnet-4
        </span>
      </div>
      <form onSubmit={ask} className="p-3 sm:p-4 flex flex-col sm:flex-row gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="e.g. should we evacuate F4 now?"
          className="flex-1 min-w-0 h-11 bg-surface-2 border border-border px-3 text-[13px] placeholder:text-muted-foreground/60 focus:outline-none focus:border-info"
        />
        <button
          type="submit"
          disabled={loading || !q.trim()}
          className="h-11 px-4 bg-info text-background font-mono text-[11px] uppercase tracking-wider font-semibold disabled:opacity-40 hover:bg-info/90 flex items-center justify-center gap-2 sm:w-auto w-full"
        >
          <Send className="h-3.5 w-3.5" aria-hidden />
          Send
        </button>
      </form>
      {(loading || response) && (
        <div className="px-3 sm:px-4 pb-4">
          <div className="bg-surface-2 border border-border p-3 max-h-48 overflow-y-auto scroll-touch">
            {loading ? (
              <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
                <span className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-info animate-bounce [animation-delay:-0.3s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-info animate-bounce [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-info animate-bounce" />
                </span>
                Analysing crisis state…
              </div>
            ) : (
              <p className="text-[13px] leading-relaxed text-foreground whitespace-pre-wrap">{response}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

/* ========================= External Services ========================= */

function ServicesStrip() {
  const services = [
    { name: "Fire Dept", state: "En route", detail: "ETA 4:12", tone: "warn" as const },
    { name: "Police", state: "Standby", detail: "2 units", tone: "info" as const },
    { name: "EMS", state: "Dispatched", detail: "3 units", tone: "warn" as const },
    { name: "Building Mgmt", state: "On site", detail: "B. Cohen", tone: "safe" as const },
  ]
  return (
    <div className="px-3 sm:px-4 lg:px-6">
      <div className="flex items-center gap-2 mb-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          External Services
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-2">
        {services.map((s) => (
          <ServiceCard key={s.name} {...s} />
        ))}
      </div>
      {/* Mobile horizontal scroll */}
      <div className="md:hidden -mx-3 px-3 pb-1 flex gap-2 overflow-x-auto scroll-touch snap-x snap-mandatory">
        {services.map((s) => (
          <div key={s.name} className="snap-start shrink-0 min-w-[160px]">
            <ServiceCard {...s} />
          </div>
        ))}
      </div>
    </div>
  )
}

function ServiceCard({
  name,
  state,
  detail,
  tone,
}: {
  name: string
  state: string
  detail: string
  tone: "warn" | "safe" | "info" | "crisis"
}) {
  const dot =
    tone === "crisis"
      ? "bg-crisis"
      : tone === "warn"
      ? "bg-warn"
      : tone === "safe"
      ? "bg-safe"
      : "bg-info"
  return (
    <div className="bg-card border border-border p-3 h-full">
      <div className="flex items-center gap-2 mb-1.5">
        <span className={cn("h-1.5 w-1.5 rounded-full", dot)} />
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{state}</span>
      </div>
      <div className="text-[13px] font-medium truncate">{name}</div>
      <div className="font-mono text-[11px] text-muted-foreground tabular-nums mt-0.5 truncate">{detail}</div>
    </div>
  )
}

/* ============================ Bottom Sheet =========================== */

function RoomSheet({ room, onClose }: { room: Room | null; onClose: () => void }) {
  if (!room) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-end lg:items-center lg:justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={`Room ${room.id} details`}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 animate-in fade-in"
      />
      <div className="relative w-full lg:w-[420px] bg-card border-t lg:border border-border animate-in slide-in-from-bottom lg:slide-in-from-bottom-4 duration-200">
        <div className="flex items-start justify-between px-4 py-3 border-b border-border">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Room</span>
              <span
                className={cn(
                  "font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 border",
                  room.status === "help"
                    ? "border-crisis/50 text-crisis bg-crisis/10"
                    : room.status === "danger"
                    ? "border-crisis/40 text-crisis bg-crisis/5"
                    : room.status === "unknown"
                    ? "border-warn/50 text-warn bg-warn/10"
                    : "border-safe/50 text-safe bg-safe/10",
                )}
              >
                {statusLabel(room.status)}
              </span>
            </div>
            <div className="font-mono text-[28px] font-semibold tabular-nums leading-none">{room.id}</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="h-11 w-11 -mr-2 -mt-1 flex items-center justify-center text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <dl className="grid grid-cols-2 gap-px bg-border border-b border-border">
          <Cell label="Guest" value={room.guest} />
          <Cell label="Floor" value={`F${room.floor}`} mono />
          <Cell label="Assigned staff" value={room.staff ?? "—"} />
          <Cell label="Flags" value={room.flags?.join(", ") ?? "None"} />
        </dl>

        <div className="p-3 sm:p-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            className="h-11 bg-surface-2 border border-border text-[12px] font-mono uppercase tracking-wider hover:bg-surface-2/60"
          >
            SMS guest
          </button>
          <button
            type="button"
            className="h-11 bg-crisis text-crisis-foreground text-[12px] font-mono uppercase tracking-wider font-semibold hover:bg-crisis/90"
          >
            Dispatch
          </button>
        </div>
      </div>
    </div>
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

/* ============================== Page ================================= */

export function ControlDashboard() {
  const [elapsed, setElapsed] = useState(272) // 00:04:32
  const [safe, setSafe] = useState(67)
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)
  const rooms = useMemo(buildRooms, [])

  useEffect(() => {
    const t = setInterval(() => setElapsed((v) => v + 1), 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const t = setInterval(() => {
      setSafe((v) => (v < 130 ? v + 1 : v))
    }, 2000)
    return () => clearInterval(t)
  }, [])

  const unaccounted = Math.max(0, 142 - 8 - safe)

  const tasks: Task[] = [
    { id: "t1", title: "Sweep rooms 312–320", detail: "Door knock + verify, escalate if no answer.", staff: "Alvarez · F3", priority: "P1", eta: 240 },
    { id: "t2", title: "Assist mobility-impaired guest", detail: "Room 712 · wheelchair · use stairwell A", staff: "Park · F7", priority: "P1", eta: 360 },
    { id: "t3", title: "Verify stairwell B clear", detail: "Smoke density rising — check & report.", staff: "Diaz · F4", priority: "P2", eta: 180 },
    { id: "t4", title: "Lobby triage station", detail: "Set up roll-call clipboard at front desk.", staff: "Nguyen · L1", priority: "P2", eta: 120 },
    { id: "t5", title: "Roll call ballroom", detail: "120-cap event, count + match guest list.", staff: "Tanaka · L1", priority: "P3", eta: 480 },
    { id: "t6", title: "Confirm elevators locked", detail: "All 4 cars to lobby + override.", staff: "Cohen · BMS", priority: "P3", eta: 60 },
  ]

  return (
    <div className="flex flex-col">
      <CrisisTopBar elapsed={elapsed} />
      <StatsRow safe={safe} unaccounted={unaccounted} />

      {/* Building + Predictive */}
      <div className="px-3 sm:px-4 lg:px-6 mt-3 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-2 sm:gap-3">
        <BuildingPanel />
        <PredictiveAI />
      </div>

      {/* Heatmap + Tasks */}
      <div className="px-3 sm:px-4 lg:px-6 mt-3 grid grid-cols-1 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-2 sm:gap-3">
        <HeatmapPanel rooms={rooms} onSelect={setSelectedRoom} />
        <TasksPanel tasks={tasks} />
      </div>

      <div className="px-3 sm:px-4 lg:px-6 mt-3">
        <AIFeed />
      </div>

      <div className="px-3 sm:px-4 lg:px-6 mt-3">
        <GeminiQuery />
      </div>

      <div className="mt-3 mb-6">
        <ServicesStrip />
      </div>

      <div className="px-3 sm:px-4 lg:px-6 pb-6 flex items-center justify-between text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2">
          <Flame className="h-3 w-3 text-crisis" aria-hidden />
          <span className="font-mono uppercase tracking-wider">Console v2.1</span>
        </div>
        <a
          className="font-mono uppercase tracking-wider hover:text-foreground inline-flex items-center gap-1"
          href="#"
        >
          Incident report <ArrowRight className="h-3 w-3" aria-hidden />
        </a>
      </div>

      <RoomSheet room={selectedRoom} onClose={() => setSelectedRoom(null)} />
    </div>
  )
}
