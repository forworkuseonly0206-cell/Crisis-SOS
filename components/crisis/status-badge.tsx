import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

type Tone = "neutral" | "crisis" | "safe" | "warn" | "muted"

const TONES: Record<Tone, string> = {
  neutral: "bg-muted text-foreground border-border",
  crisis: "bg-crisis-soft text-crisis border-crisis/20",
  safe: "bg-safe-soft text-safe border-safe/20",
  warn: "bg-warn-soft text-warn border-warn/30",
  muted: "bg-muted text-muted-foreground border-border",
}

export function StatusBadge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: Tone
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium leading-none whitespace-nowrap",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
