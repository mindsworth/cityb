import type { HTMLAttributes, ReactNode } from "react"
import { cn } from "@/lib/utils"

type SectionProps = HTMLAttributes<HTMLElement> & {
  eyebrow?: string
  title?: string
  description?: string
  children: ReactNode
  variant?: "default" | "muted" | "dark"
}

export function Section({
  eyebrow,
  title,
  description,
  children,
  className,
  variant = "default",
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "py-16 sm:py-20",
        variant === "muted" && "bg-secondary/60",
        variant === "dark" && "bg-primary text-primary-foreground",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 sm:px-8 lg:px-12">
        {(eyebrow || title || description) && (
          <div className="max-w-3xl">
            {eyebrow && (
              <p className="text-[0.7rem] font-semibold tracking-[0.32em] text-muted-foreground uppercase">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="mt-3 font-heading text-4xl leading-tight text-foreground sm:text-5xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
