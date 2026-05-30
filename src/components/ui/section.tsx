import type { HTMLAttributes, ReactNode } from "react"
import { useRef } from "react"
import { useGsapScroll } from "@/hooks/use-gsap-scroll"
import { cn } from "@/lib/utils"

type SectionProps = HTMLAttributes<HTMLElement> & {
  eyebrow?: string
  title?: string
  description?: string
  children: ReactNode
  variant?: "default" | "muted" | "dark"
  animatedHeader?: boolean
}

export function Section({
  eyebrow,
  title,
  description,
  children,
  className,
  variant = "default",
  animatedHeader = false,
  ...props
}: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  useGsapScroll(ref)

  return (
    <section
      ref={ref}
      className={cn(
        "py-16 sm:py-20",
        variant === "muted" && "bg-secondary/60",
        variant === "dark" && "bg-foreground text-background",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 sm:px-8 lg:px-12">
        {(eyebrow || title || description) && (
          <div
            className="max-w-3xl"
            {...(animatedHeader
              ? {
                  "data-animate-group": "",
                  "data-animate-type": "rise",
                  "data-animate-stagger": "0.1"
                }
              : {})}
          >
            {eyebrow && (
              <p
                {...(animatedHeader ? { "data-animate": "fade-up" } : {})}
                className="text-[0.7rem] font-semibold tracking-[0.32em] text-muted-foreground uppercase"
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <h2
                {...(animatedHeader ? { "data-animate": "fade-up" } : {})}
                className="mt-3 font-heading text-4xl leading-tight text-foreground sm:text-5xl"
              >
                {title}
              </h2>
            )}
            {description && (
              <p
                {...(animatedHeader ? { "data-animate": "fade-up" } : {})}
                className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground"
              >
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
