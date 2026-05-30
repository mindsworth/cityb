import { RiArrowRightUpLine } from "@remixicon/react"
import { Link } from "@tanstack/react-router"
import { forwardRef, type HTMLAttributes } from "react"
import { clinic } from "@/content/cityb"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Treatments", to: "/treatments" },
  { label: "Our Experts", to: "/team" },
  { label: "Contact", to: "/contact" }
] as const

function CornerRivet({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute size-2 rounded-full border border-white/25 bg-white/10",
        className
      )}
    />
  )
}

function FooterLink({
  label,
  to,
  href,
  external = false
}: {
  label: string
  to?: (typeof navLinks)[number]["to"]
  href?: string
  external?: boolean
}) {
  const className =
    "inline-flex items-center gap-1.5 text-sm text-white/82 transition hover:text-white"

  if (external && href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {label}
        <RiArrowRightUpLine className="size-3.5" />
      </a>
    )
  }

  if (to) {
    return (
      <Link to={to} className={className}>
        {label}
        <RiArrowRightUpLine className="size-3.5" />
      </Link>
    )
  }

  return null
}

export const Footer = forwardRef<HTMLElement, HTMLAttributes<HTMLElement>>(
  function Footer({ className, ...props }, ref) {
    const year = new Date().getFullYear()

    return (
      <footer
        ref={ref}
        className={cn("px-5 pb-10 pt-16 sm:px-8 lg:px-12", className)}
        {...props}
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="@container relative min-h-104 overflow-hidden rounded-[1.75rem] border border-accent/15 bg-[#110f0d] px-6 py-8 shadow-[0_30px_90px_rgba(0,0,0,0.35)] sm:min-h-128 sm:px-8 sm:py-10 lg:min-h-120 lg:px-10 lg:py-12">
            <CornerRivet className="left-5 top-5 sm:left-6 sm:top-6" />
            <CornerRivet className="right-5 top-5 sm:right-6 sm:top-6" />
            <CornerRivet className="bottom-5 left-5 sm:bottom-6 sm:left-6" />
            <CornerRivet className="right-5 bottom-5 sm:right-6 sm:bottom-6" />

            <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-xl">
                <h2 className="font-heading text-4xl font-light leading-none text-white sm:text-5xl">
                  Contacts
                </h2>
                <a
                  href={clinic.emailHref}
                  className="mt-5 inline-flex items-center gap-2 text-lg text-accent transition hover:text-accent/80 sm:text-xl"
                >
                  {clinic.email}
                  <RiArrowRightUpLine className="size-4" />
                </a>
                <a
                  href={clinic.phoneHref}
                  className="mt-3 inline-flex items-center gap-2 text-base text-accent transition hover:text-accent/80"
                >
                  {clinic.phone}
                  <RiArrowRightUpLine className="size-3.5" />
                </a>
                <p className="mt-5 max-w-sm text-sm leading-7 text-white/45">
                  {clinic.address}
                </p>
              </div>

              <div className="flex flex-col gap-5 lg:items-end lg:text-right">
                <p className="text-sm text-white/40">
                  © {year} {clinic.name}
                </p>
                <nav
                  aria-label="Footer"
                  className="flex flex-wrap gap-x-6 gap-y-3 lg:justify-end"
                >
                  {navLinks.map((link) => (
                    <FooterLink
                      key={link.label}
                      label={link.label}
                      to={link.to}
                    />
                  ))}
                  <FooterLink
                    label="Instagram"
                    href={`https://${clinic.website}`}
                    external
                  />
                </nav>
              </div>
            </div>

            <p
              aria-hidden
              className="pointer-events-none absolute right-0 bottom-0 left-0 z-0 w-full translate-y-[20%] scale-x-[1.02] select-none whitespace-nowrap text-center font-heading text-[clamp(14rem,33cqi,24rem)] font-semibold leading-none -tracking-widest text-white/[0.07]"
            >
              CityB
            </p>
          </div>
        </div>
      </footer>
    )
  }
)
