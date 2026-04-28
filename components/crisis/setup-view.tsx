"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Layers,
  Users,
  UserCog,
  QrCode,
  PlayCircle,
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  MoreHorizontal,
  Flame,
  Shield,
  Activity,
  Heart,
} from "lucide-react"

type TabKey = "plans" | "guests" | "staff" | "qr" | "drill"

const TABS: { key: TabKey; label: string; icon: typeof Layers }[] = [
  { key: "plans", label: "Floor Plans", icon: Layers },
  { key: "guests", label: "Room–Guest Mapping", icon: Users },
  { key: "staff", label: "Staff Roles", icon: UserCog },
  { key: "qr", label: "QR Codes", icon: QrCode },
  { key: "drill", label: "Drill Mode", icon: PlayCircle },
]

export function SetupView() {
  const [tab, setTab] = useState<TabKey>("plans")

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Desktop sub-sidebar */}
      <aside className="hidden lg:flex w-[200px] shrink-0 flex-col border-r border-border bg-card">
        <div className="px-4 h-12 flex items-center border-b border-border">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Setup
          </span>
        </div>
        <nav className="p-2 flex flex-col gap-0.5" aria-label="Setup sections">
          {TABS.map((t) => {
            const Icon = t.icon
            const active = t.key === tab
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={cn(
                  "h-9 px-2.5 text-[13px] flex items-center gap-2.5 transition-colors",
                  active
                    ? "bg-crisis/10 text-crisis"
                    : "text-muted-foreground hover:text-foreground hover:bg-surface-2",
                )}
              >
                {active && <span className="absolute left-0 w-[2px] h-6 bg-crisis" aria-hidden />}
                <Icon className="h-4 w-4 shrink-0" aria-hidden />
                <span className="truncate">{t.label}</span>
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Mobile / tablet pill tabs */}
      <div className="lg:hidden border-b border-border bg-card sticky top-0 z-10">
        <div
          className="flex gap-1.5 overflow-x-auto scroll-touch px-3 py-2.5"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {TABS.map((t) => {
            const Icon = t.icon
            const active = t.key === tab
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={cn(
                  "shrink-0 h-9 px-3 text-[13px] border flex items-center gap-1.5 transition-colors",
                  active
                    ? "border-crisis bg-crisis/10 text-crisis"
                    : "border-border bg-surface-2 text-muted-foreground",
                )}
                style={{ scrollSnapAlign: "start" }}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
                <span className="whitespace-nowrap">{t.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 min-w-0 p-3 sm:p-4 lg:p-6">
        {tab === "plans" && <FloorPlans />}
        {tab === "guests" && <GuestMapping />}
        {tab === "staff" && <StaffRoles />}
        {tab === "qr" && <QrCodes />}
        {tab === "drill" && <DrillMode />}
      </main>
    </div>
  )
}

/* ============================ Floor Plans ============================ */

const PLANS = [
  { name: "Floor 1 — Lobby & Bar.pdf", date: "2025-09-12", rooms: 8, status: "Parsed" as const },
  { name: "Floor 2 — Conference.pdf", date: "2025-09-12", rooms: 14, status: "Parsed" as const },
  { name: "Floor 3 — Standard.pdf", date: "2025-09-12", rooms: 18, status: "Parsed" as const },
  { name: "Floor 4 — Standard.pdf", date: "2025-09-13", rooms: 14, status: "Review" as const },
  { name: "Floor 5–7 — Standard.pdf", date: "2025-10-02", rooms: 42, status: "Parsed" as const },
  { name: "Floor 8 — Executive.pdf", date: "2025-10-15", rooms: 10, status: "Parsing" as const },
]

function FloorPlans() {
  return (
    <div className="flex flex-col gap-4">
      <SectionHead
        title="Floor Plans"
        sub="Upload PDFs or DXFs. Gemini parses room geometry automatically."
      />
      <div className="border-2 border-dashed border-border bg-card p-6 sm:p-8 text-center">
        <UploadCloud className="h-7 w-7 text-muted-foreground mx-auto mb-2" aria-hidden />
        <div className="text-[13px] font-medium">Drop floor plan files here</div>
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mt-1">
          PDF · DXF · DWG up to 25 MB
        </p>
        <button
          type="button"
          className="mt-3 h-10 min-w-[44px] px-4 bg-info text-background font-mono text-[11px] uppercase tracking-wider font-semibold"
        >
          Browse files
        </button>
      </div>

      {/* Desktop / tablet table */}
      <div className="hidden sm:block bg-card border border-border">
        <table className="w-full">
          <thead className="bg-surface-2">
            <tr className="text-left">
              <Th>File</Th>
              <Th>Uploaded</Th>
              <Th>Rooms</Th>
              <Th>Status</Th>
              <Th> </Th>
            </tr>
          </thead>
          <tbody>
            {PLANS.map((p) => (
              <tr key={p.name} className="border-t border-border">
                <Td>{p.name}</Td>
                <Td mono>{p.date}</Td>
                <Td mono>{p.rooms}</Td>
                <Td>
                  <StatusPill status={p.status} />
                </Td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    aria-label="Open menu"
                    className="h-8 w-8 inline-flex items-center justify-center hover:bg-surface-2"
                  >
                    <MoreHorizontal className="h-4 w-4" aria-hidden />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="sm:hidden flex flex-col gap-2">
        {PLANS.map((p) => (
          <li key={p.name} className="bg-card border border-border p-3">
            <div className="flex items-start gap-2">
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-medium truncate">{p.name}</div>
                <div className="font-mono text-[11px] text-muted-foreground tabular-nums mt-1">
                  {p.date} · {p.rooms} rooms
                </div>
              </div>
              <button
                type="button"
                aria-label="Menu"
                className="h-11 w-11 -mr-1 -mt-1 inline-flex items-center justify-center text-muted-foreground"
              >
                <MoreHorizontal className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <div className="mt-2">
              <StatusPill status={p.status} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function StatusPill({ status }: { status: "Parsed" | "Review" | "Parsing" }) {
  const cls =
    status === "Parsed"
      ? "border-safe/40 text-safe bg-safe/10"
      : status === "Review"
      ? "border-warn/40 text-warn bg-warn/10"
      : "border-info/40 text-info bg-info/10"
  return (
    <span className={cn("font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 border", cls)}>
      {status}
    </span>
  )
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
      {children}
    </th>
  )
}

function Td({ children, mono }: { children: React.ReactNode; mono?: boolean }) {
  return (
    <td className={cn("px-4 py-3 text-[13px]", mono && "font-mono tabular-nums")}>
      {children}
    </td>
  )
}

/* =========================== Guest Mapping =========================== */

const GUESTS = [
  { room: "312", name: "R. Okafor", checkin: "Oct 22", checkout: "Oct 25", flag: "Mobility" },
  { room: "318", name: "A. Patel", checkin: "Oct 22", checkout: "Oct 23", flag: "Elderly" },
  { room: "402", name: "M. Chen", checkin: "Oct 21", checkout: "Oct 26", flag: "—" },
  { room: "508", name: "L. Garcia", checkin: "Oct 22", checkout: "Oct 24", flag: "—" },
  { room: "712", name: "K. Tanaka", checkin: "Oct 22", checkout: "Oct 23", flag: "Mobility" },
  { room: "904", name: "S. Müller", checkin: "Oct 22", checkout: "Oct 24", flag: "VIP" },
]

function GuestMapping() {
  return (
    <div className="flex flex-col gap-4">
      <SectionHead title="Room–Guest Mapping" sub="Synced from Mews PMS · Last sync 14s ago." />

      <div className="hidden sm:block bg-card border border-border overflow-hidden">
        <table className="w-full">
          <thead className="bg-surface-2">
            <tr className="text-left">
              <Th>Room</Th>
              <Th>Guest</Th>
              <Th>Check-in</Th>
              <Th>Check-out</Th>
              <Th>Flag</Th>
            </tr>
          </thead>
          <tbody>
            {GUESTS.map((g) => (
              <tr key={g.room} className="border-t border-border">
                <Td mono>{g.room}</Td>
                <Td>{g.name}</Td>
                <Td mono>{g.checkin}</Td>
                <Td mono>{g.checkout}</Td>
                <Td>
                  {g.flag === "—" ? (
                    <span className="text-muted-foreground">—</span>
                  ) : (
                    <FlagPill flag={g.flag} />
                  )}
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <ul className="sm:hidden flex flex-col gap-2">
        {GUESTS.map((g) => (
          <li key={g.room} className="bg-card border border-border p-3">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[20px] font-semibold tabular-nums shrink-0">{g.room}</span>
              <span className="text-[13px] font-medium truncate">{g.name}</span>
              {g.flag !== "—" && <FlagPill flag={g.flag} />}
            </div>
            <div className="font-mono text-[11px] text-muted-foreground tabular-nums mt-1.5">
              {g.checkin} → {g.checkout}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function FlagPill({ flag }: { flag: string }) {
  const tone =
    flag === "VIP"
      ? "border-info/40 text-info bg-info/10"
      : flag === "Mobility" || flag === "Elderly"
      ? "border-warn/40 text-warn bg-warn/10"
      : "border-border text-muted-foreground"
  return (
    <span className={cn("font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 border", tone)}>
      {flag}
    </span>
  )
}

/* ============================ Staff Roles ============================ */

const ROLES = [
  {
    name: "Floor Marshal",
    icon: Shield,
    count: 6,
    perms: ["Sweep rooms", "Confirm safe", "Override locks"],
    coverage: "F1–F10 covered",
    coverageOk: true,
  },
  {
    name: "Triage Lead",
    icon: Heart,
    count: 2,
    perms: ["First aid", "EMS handoff", "Medical roster"],
    coverage: "Lobby + ballroom",
    coverageOk: true,
  },
  {
    name: "Comms Officer",
    icon: Activity,
    count: 1,
    perms: ["Broadcast SMS", "Liaise FDNY", "Press hold"],
    coverage: "Single point of failure",
    coverageOk: false,
  },
  {
    name: "Reception Captain",
    icon: Users,
    count: 3,
    perms: ["Roll call", "Guest reunite", "PMS unlock"],
    coverage: "L1 + assembly",
    coverageOk: true,
  },
]

function StaffRoles() {
  return (
    <div className="flex flex-col gap-4">
      <SectionHead title="Staff Roles" sub="Permissions & coverage. Drag staff into roles to reassign." />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {ROLES.map((r) => {
          const Icon = r.icon
          return (
            <div key={r.name} className="bg-card border border-border p-4">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 bg-surface-2 border border-border flex items-center justify-center">
                    <Icon className="h-4 w-4 text-foreground" aria-hidden />
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold">{r.name}</div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {r.count} assigned
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="h-9 px-3 border border-border bg-surface-2 font-mono text-[10px] uppercase tracking-wider"
                >
                  Edit
                </button>
              </div>
              <div className="flex flex-wrap gap-1 mb-3">
                {r.perms.map((p) => (
                  <span
                    key={p}
                    className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 border border-border bg-surface-2 text-muted-foreground"
                  >
                    {p}
                  </span>
                ))}
              </div>
              <div
                className={cn(
                  "border px-3 py-2 flex items-center gap-2 text-[12px]",
                  r.coverageOk
                    ? "border-safe/30 bg-safe/5 text-safe"
                    : "border-warn/40 bg-warn/10 text-warn",
                )}
              >
                {r.coverageOk ? (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden />
                ) : (
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden />
                )}
                <span className="truncate">{r.coverage}</span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="border border-warn/40 bg-warn/10 px-4 py-3 flex items-start gap-2.5">
        <AlertTriangle className="h-4 w-4 text-warn shrink-0 mt-0.5" aria-hidden />
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-semibold text-warn">Coverage gap detected</div>
          <p className="text-[12px] text-muted-foreground mt-0.5 leading-snug">
            Comms Officer is staffed by 1 person — assign a backup to avoid single-point failure.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ============================== QR Codes ============================= */

function QrCodes() {
  return (
    <div className="flex flex-col gap-4">
      <SectionHead title="QR Codes" sub="Print & place near each room door + emergency map." />

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)] gap-3">
        {/* Sticker preview */}
        <div className="bg-card border border-border p-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground mb-2">
            Sticker preview · Room 312
          </div>
          <div className="bg-background border border-border p-3 flex flex-col items-center">
            <FakeQr />
            <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mt-2">
              CRISIS SOS
            </div>
            <div className="font-mono text-[18px] font-semibold tabular-nums mt-0.5">312</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground mt-0.5">
              Scan if alarm sounds
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-3">
            <button className="h-10 border border-border bg-surface-2 font-mono text-[11px] uppercase tracking-wider">
              Print PDF
            </button>
            <button className="h-10 bg-info text-background font-mono text-[11px] uppercase tracking-wider font-semibold">
              Generate
            </button>
          </div>
        </div>

        {/* Batches list */}
        <div className="bg-card border border-border">
          <div className="px-4 h-11 flex items-center border-b border-border">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Generated batches
            </span>
            <span className="ml-auto font-mono text-[10px] text-muted-foreground tabular-nums">
              4 batches
            </span>
          </div>
          <ul className="divide-y divide-border">
            {[
              { label: "Floors 1–4 · 64 stickers", date: "Oct 12 · 09:14", state: "Printed" },
              { label: "Floors 5–7 · 42 stickers", date: "Oct 12 · 09:18", state: "Printed" },
              { label: "Floor 8 · 10 stickers", date: "Oct 14 · 16:02", state: "Pending" },
              { label: "Lobby + ballroom · 6 stickers", date: "Oct 16 · 11:30", state: "Printed" },
            ].map((b) => (
              <li key={b.label} className="px-4 py-3 flex items-center gap-3">
                <QrCode className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] truncate">{b.label}</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground tabular-nums mt-0.5">
                    {b.date}
                  </div>
                </div>
                <span
                  className={cn(
                    "font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 border",
                    b.state === "Printed"
                      ? "border-safe/40 text-safe bg-safe/10"
                      : "border-warn/40 text-warn bg-warn/10",
                  )}
                >
                  {b.state}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border border-border bg-card p-4 flex items-start gap-2.5">
        <Sparkles className="h-4 w-4 text-info shrink-0 mt-0.5" aria-hidden />
        <p className="text-[12px] text-muted-foreground leading-relaxed">
          Place stickers at <span className="text-foreground">eye level</span> beside the door, on the bedside
          phone, and inside the bathroom. Scanning instantly opens the guest emergency page tied to that room.
        </p>
      </div>
    </div>
  )
}

function FakeQr() {
  return (
    <div className="grid grid-cols-9 gap-px bg-foreground p-1.5">
      {Array.from({ length: 81 }).map((_, i) => {
        const on = (i * 17) % 7 < 3 || i === 0 || i === 8 || i === 72
        return <span key={i} className={cn("h-3 w-3", on ? "bg-foreground" : "bg-background")} />
      })}
    </div>
  )
}

/* ============================== Drill Mode =========================== */

const DRILLS = [
  {
    name: "Fire Drill",
    icon: Flame,
    description: "Simulate floor-of-origin fire. SMS guests, dispatch staff, time evacuation.",
    last: "Oct 12, 14:02 — 4:18 evac",
    duration: "~6 min",
  },
  {
    name: "Intruder Drill",
    icon: Shield,
    description: "Lockdown protocol, lobby comms, silent alert routes.",
    last: "Sep 28, 10:30 — 3:42 lockdown",
    duration: "~4 min",
  },
  {
    name: "Earthquake Drill",
    icon: Activity,
    description: "Drop-cover-hold, structural integrity check, post-event headcount.",
    last: "Aug 04, 16:12 — 5:09 muster",
    duration: "~5 min",
  },
  {
    name: "Medical Drill",
    icon: Heart,
    description: "Triage walk-through, AED retrieval, EMS handoff with mock patient.",
    last: "Sep 14, 11:15 — 2:50 stabilise",
    duration: "~3 min",
  },
]

function DrillMode() {
  return (
    <div className="flex flex-col gap-4">
      <SectionHead
        title="Drill Mode"
        sub="Run scenario simulations end-to-end. No real guests are notified."
      />

      <div className="border border-border bg-card p-4 flex items-start gap-2.5">
        <AlertTriangle className="h-4 w-4 text-warn shrink-0 mt-0.5" aria-hidden />
        <div>
          <div className="text-[13px] font-semibold">How drill mode works</div>
          <p className="text-[12px] text-muted-foreground mt-1 leading-relaxed">
            Drills route to <span className="font-mono text-foreground">@drill</span> phone numbers only. The
            real guest list, FDNY pager, and PMS write-back are <span className="text-foreground">disabled</span>{" "}
            until you press End.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {DRILLS.map((d) => {
          const Icon = d.icon
          return (
            <div key={d.name} className="bg-card border border-border p-4 flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-8 w-8 bg-surface-2 border border-border flex items-center justify-center">
                  <Icon className="h-4 w-4 text-foreground" aria-hidden />
                </div>
                <div className="text-[14px] font-semibold">{d.name}</div>
                <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {d.duration}
                </span>
              </div>
              <p className="text-[12px] text-muted-foreground leading-relaxed">{d.description}</p>
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground tabular-nums mt-3 pt-3 border-t border-border">
                Last run · {d.last}
              </div>
              <button
                type="button"
                className="mt-3 h-11 min-w-[44px] border border-border bg-surface-2 font-mono text-[11px] uppercase tracking-wider hover:border-info hover:text-info transition-colors"
              >
                Start drill
              </button>
            </div>
          )
        })}
      </div>

      {/* History */}
      <div className="bg-card border border-border">
        <div className="px-4 h-11 flex items-center border-b border-border">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Recent runs
          </span>
        </div>
        <ul className="divide-y divide-border">
          {[
            { type: "Fire", date: "Oct 12 · 14:02", duration: "4:18", result: "Pass" },
            { type: "Medical", date: "Sep 14 · 11:15", duration: "2:50", result: "Pass" },
            { type: "Earthquake", date: "Aug 04 · 16:12", duration: "5:09", result: "Review" },
          ].map((r) => (
            <li key={r.date} className="px-4 py-3 flex items-center gap-3 text-[13px]">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground w-20 shrink-0">
                {r.type}
              </span>
              <span className="font-mono text-[11px] tabular-nums text-muted-foreground flex-1 truncate">
                {r.date}
              </span>
              <span className="font-mono text-[11px] tabular-nums">{r.duration}</span>
              <span
                className={cn(
                  "font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 border",
                  r.result === "Pass"
                    ? "border-safe/40 text-safe bg-safe/10"
                    : "border-warn/40 text-warn bg-warn/10",
                )}
              >
                {r.result}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ============================== Section Head ========================= */

function SectionHead({ title, sub }: { title: string; sub: string }) {
  return (
    <div>
      <h1 className="text-[18px] sm:text-[20px] font-semibold leading-tight">{title}</h1>
      <p className="text-[13px] text-muted-foreground mt-1 leading-relaxed">{sub}</p>
    </div>
  )
}
