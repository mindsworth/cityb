import { RiPhoneLine } from "@remixicon/react"
import { Link } from "@tanstack/react-router"
import { MobileNav } from "@/components/layout/mobile-nav"
import { navItems } from "@/components/layout/nav-items"
import { ThemeToggle } from "@/components/theme-toggle"
import { buttonVariants } from "@/components/ui/button"
import { clinic } from "@/content/cityb"
import { cn } from "@/lib/utils"

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/45 bg-background/72 backdrop-blur-2xl">
      <div className="mx-auto flex h-[4.75rem] w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          className="group flex items-center gap-3"
          aria-label="CityB Aesthetic Clinic home"
        >
          <CityBMark />
          <div className="leading-none hidden md:block">
            <p className="font-heading text-[1.35rem] font-medium tracking-[0.04em] text-foreground">
              CityB
            </p>
            <p className="mt-1 text-[0.58rem] font-semibold tracking-[0.32em] text-muted-foreground uppercase">
              Aesthetic
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 rounded-full border border-border/60 bg-card/55 p-1 shadow-[0_8px_40px_rgba(28,22,16,0.04)] backdrop-blur-md lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-4 py-2 text-[0.68rem] font-semibold tracking-[0.2em] text-muted-foreground uppercase transition duration-500 hover:bg-secondary/70 hover:text-foreground"
              activeOptions={{ exact: true }}
              activeProps={{
                className:
                  "bg-secondary/80 text-foreground ring-1 ring-accent/25"
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={clinic.phoneHref}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "hidden rounded-full border-border/70 px-4 tracking-[0.16em] uppercase sm:inline-flex"
            )}
          >
            <RiPhoneLine data-icon="inline-start" />
            Call Us
          </a>
          <Link
            to="/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "rounded-full px-5 tracking-[0.16em] uppercase shadow-[0_10px_30px_rgba(28,22,16,0.12)]"
            )}
          >
            Book Appointment
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}

function CityBMark() {
  return (
    <div className="relative flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_8px_24px_rgba(28,22,16,0.14)] ring-1 ring-accent/40 transition duration-500 group-hover:ring-accent/70">
      <div className="absolute inset-1 rounded-full border border-accent/60" />
      <span className="relative font-heading text-[1.65rem] font-light leading-none text-accent">
        A
      </span>
      <span className="sr-only">CityB Aesthetic logo</span>
    </div>
  )
}
