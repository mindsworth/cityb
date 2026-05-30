import type { HTMLAttributes } from "react"
import { cn } from "@/lib/utils"

export function Badge({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-accent/25 bg-accent/8 px-3 py-1 text-[0.64rem] font-semibold tracking-[0.22em] text-accent uppercase",
        className
      )}
      {...props}
    />
  )
}
