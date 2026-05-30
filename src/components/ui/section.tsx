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
        "py-20 sm:py-24",
        variant === "muted" &&
          "border-y border-border/50 bg-secondary/35 backdrop-blur-sm",
        variant === "dark" && "bg-foreground text-background",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-5 sm:px-8 lg:px-12">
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
              <div
                {...(animatedHeader ? { "data-animate": "fade-up" } : {})}
                className="flex items-center gap-3"
              >
                <span aria-hidden className="luxury-divider" />
                <p className="luxury-eyebrow">{eyebrow}</p>
              </div>
            )}
            {title && (
              <h2
                {...(animatedHeader ? { "data-animate": "fade-up" } : {})}
                className="mt-5 font-heading text-4xl font-light leading-[1.05] tracking-[-0.02em] text-foreground sm:text-5xl lg:text-[3.35rem]"
              >
                {title}
              </h2>
            )}
            {description && (
              <p
                {...(animatedHeader ? { "data-animate": "fade-up" } : {})}
                className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground"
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
