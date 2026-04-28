"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { Check, AlertCircle, Volume2, VolumeX, Phone, MessageSquareText } from "lucide-react"

function fmtTimer(totalSec: number) {
  const h = Math.floor(totalSec / 3600)
  const m = Math.floor((totalSec % 3600) / 60)
  const s = totalSec % 60
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
}

type GuestState = "idle" | "safe" | "help"

function FloorPlanSvg() {
  return (
    <svg
      viewBox="0 0 360 200"
      className="w-full h-auto"
      role="img"
      aria-label="Floor 5 plan: your room and exit route"
    >
      <rect x="6" y="6" width="348" height="188" fill="#111113" stroke="#2a2a2e" strokeWidth="1" />

      {/* Rooms north side */}
      {Array.from({ length: 8 }).map((_, i) => {
        const x = 14 + i * 42
        const isYou = i === 4
        return (
          <g key={`n${i}`}>
            <rect
              x={x}
              y="14"
              width="36"
              height="56"
              fill={isYou ? "#061322" : "#18181b"}
              stroke={isYou ? "#3399ff" : "#2a2a2e"}
              strokeWidth={isYou ? "1.5" : "1"}
            />
            <text
              x={x + 18}
              y="46"
              fill={isYou ? "#3399ff" : "#8a8a92"}
              fontSize="9"
              fontFamily="ui-monospace, monospace"
              textAnchor="middle"
            >
              {`50${i + 1}`}
            </text>
          </g>
        )
      })}

      {/* Corridor */}
      <rect x="14" y="78" width="332" height="36" fill="#0a0a0b" stroke="#2a2a2e" />

      {/* Rooms south side, danger on right */}
      {Array.from({ length: 8 }).map((_, i) => {
        const x = 14 + i * 42
        const isDanger = i >= 6
        return (
          <g key={`s${i}`}>
            <rect
              x={x}
              y="122"
              width="36"
              height="56"
              fill={isDanger ? "#1a0805" : "#18181b"}
              stroke={isDanger ? "#cc2200" : "#2a2a2e"}
            />
            {isDanger && (
              <rect x={x} y="122" width="36" height="56" fill="#cc2200" opacity="0.18">
                <animate attributeName="opacity" values="0.10;0.30;0.10" dur="1.6s" repeatCount="indefinite" />
              </rect>
            )}
            <text
              x={x + 18}
              y="156"
              fill={isDanger ? "#cc2200" : "#8a8a92"}
              fontSize="9"
              fontFamily="ui-monospace, monospace"
              textAnchor="middle"
            >
              {`5${i + 9}`}
            </text>
          </g>
        )
      })}

      {/* Left exit */}
      <rect x="6" y="78" width="20" height="36" fill="#00aa44" />
      <text
        x="16"
        y="100"
        fill="#0a0a0b"
        fontSize="8"
        fontFamily="ui-monospace, monospace"
        fontWeight="700"
        textAnchor="middle"
      >
        EXIT
      </text>

      {/* You marker on north room (room 505) */}
      <circle cx="182" cy="42" r="6" fill="#3399ff" />
      <circle cx="182" cy="42" r="6" fill="none" stroke="#3399ff" strokeWidth="2" opacity="0.5">
        <animate attributeName="r" values="6;12;6" dur="1.6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0;0.6" dur="1.6s" repeatCount="indefinite" />
      </circle>

      {/* Exit route arrow */}
      <path
        d="M 182 70 L 182 96 L 26 96"
        fill="none"
        stroke="#00aa44"
        strokeWidth="2.5"
        strokeDasharray="5 4"
        strokeLinecap="round"
      >
        <animate attributeName="stroke-dashoffset" values="0;-18" dur="1.2s" repeatCount="indefinite" />
      </path>
      <polygon points="22,92 22,100 14,96" fill="#00aa44" />
    </svg>
  )
}

function PhoneScreen() {
  const [elapsed, setElapsed] = useState(272)
  const [state, setState] = useState<GuestState>("idle")
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setElapsed((v) => v + 1), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="flex flex-col w-full bg-card">
      {/* Crisis header */}
      <div className="bg-crisis text-crisis-foreground px-5 py-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-crisis-foreground animate-ping opacity-60" />
            <span className="relative h-2 w-2 rounded-full bg-crisis-foreground" />
          </span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">Emergency</span>
          <span className="ml-auto font-mono text-[12px] font-semibold tabular-nums">{fmtTimer(elapsed)}</span>
        </div>
        <div className="text-[16px] font-semibold leading-tight">Fire on Floor 3</div>
        <div className="text-[13px] opacity-90 mt-0.5">
          Stay calm. Follow the safest exit route shown below.
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 px-5 py-4 flex flex-col gap-4">
        {/* Room ID */}
        <div className="border border-border bg-surface-2 p-3">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Your room</div>
          <div className="flex items-baseline justify-between mt-1">
            <span className="font-mono text-[26px] font-semibold tabular-nums">505</span>
            <span className="font-mono text-[11px] text-muted-foreground tabular-nums">FLOOR 5 · WEST</span>
          </div>
        </div>

        {/* Floor map */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Exit route
            </span>
            <span className="ml-auto font-mono text-[10px] tabular-nums text-safe">↳ 41 m · stairwell A</span>
          </div>
          <div className="border border-border bg-surface-2 p-2">
            <FloorPlanSvg />
          </div>
          <div className="flex items-center gap-3 sm:gap-4 mt-2 flex-wrap">
            <Legend color="bg-info" label="You" />
            <Legend color="bg-safe" label="Exit route" />
            <Legend color="bg-crisis" label="Avoid" />
          </div>
        </div>

        {/* Buttons */}
        {state === "idle" && (
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setState("safe")}
              className="w-full min-h-[64px] bg-safe text-background font-mono text-[14px] font-bold uppercase tracking-[0.12em] flex items-center justify-center gap-2 active:bg-safe/90 transition-colors"
            >
              <Check className="h-5 w-5" aria-hidden />
              I am safe
            </button>
            <button
              type="button"
              onClick={() => setState("help")}
              className="w-full min-h-[64px] bg-crisis text-crisis-foreground font-mono text-[14px] font-bold uppercase tracking-[0.12em] flex items-center justify-center gap-2 active:bg-crisis/90 transition-colors"
            >
              <AlertCircle className="h-5 w-5" aria-hidden />
              I need help
            </button>
          </div>
        )}

        {state === "safe" && (
          <div className="border border-safe/40 bg-safe/10 p-4 text-center">
            <Check className="h-7 w-7 text-safe mx-auto mb-2" aria-hidden />
            <div className="text-[15px] font-semibold text-safe">You are marked safe</div>
            <p className="text-[12px] text-muted-foreground mt-1 leading-relaxed">
              Manager has been notified. Stay near a staff member at the assembly point.
            </p>
            <button
              type="button"
              onClick={() => setState("idle")}
              className="mt-3 h-9 px-4 border border-border bg-surface-2 text-[12px] font-mono uppercase tracking-wider"
            >
              Undo
            </button>
          </div>
        )}

        {state === "help" && (
          <div className="border border-crisis/50 bg-crisis/10 p-4 text-center">
            <AlertCircle className="h-7 w-7 text-crisis mx-auto mb-2" aria-hidden />
            <div className="text-[15px] font-semibold text-crisis">Help is on the way</div>
            <p className="text-[12px] text-muted-foreground mt-1 leading-relaxed">
              Staff dispatched to room 505. Stay where you are. ETA 2:30.
            </p>
            <div className="grid grid-cols-2 gap-2 mt-3">
              <a
                href="tel:911"
                className="h-11 border border-border bg-surface-2 text-[12px] font-mono uppercase tracking-wider flex items-center justify-center gap-1.5"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden /> Call 911
              </a>
              <button
                type="button"
                className="h-11 border border-border bg-surface-2 text-[12px] font-mono uppercase tracking-wider flex items-center justify-center gap-1.5"
              >
                <MessageSquareText className="h-3.5 w-3.5" aria-hidden /> SMS staff
              </button>
            </div>
          </div>
        )}

        {/* Audio button */}
        <button
          type="button"
          onClick={() => setMuted((v) => !v)}
          className="w-full min-h-[44px] border border-border bg-surface-2 flex items-center justify-center gap-2 text-[13px] font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground"
        >
          {muted ? <VolumeX className="h-4 w-4" aria-hidden /> : <Volume2 className="h-4 w-4" aria-hidden />}
          {muted ? "Audio guidance off" : "Audio guidance on"}
        </button>

        <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
          Do <span className="text-foreground">not</span> use the elevator. If the door is hot, stay in your
          room and call 911.
        </p>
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

export function GuestView() {
  return (
    <div className="min-h-screen bg-background">
      {/* Mobile: full screen — no card.
          Tablet: 480px centered. Desktop: 360px centered. */}
      <div className="md:flex md:items-start md:justify-center md:py-8 lg:py-12">
        <div className="w-full md:w-[480px] lg:w-[360px] md:border md:border-border">
          <PhoneScreen />
        </div>
      </div>

      <div className="hidden md:block text-center mt-4 mb-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          Guest mobile preview · Grand Meridian
        </span>
      </div>
    </div>
  )
}
