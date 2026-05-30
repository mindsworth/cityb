import { RiMenu3Line, RiPhoneLine } from "@remixicon/react"
import { Link } from "@tanstack/react-router"
import { ThemeToggle } from "@/components/theme-toggle"
import { buttonVariants } from "@/components/ui/button"
import { clinic } from "@/content/cityb"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Home", to: "/" },
  { label: "Treatments", to: "/treatments" },
  { label: "Team", to: "/team" },
  { label: "Contact", to: "/contact" }
] as const

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/82 backdrop-blur-xl">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          className="flex items-center gap-3"
          aria-label="CityB Aesthetic Clinic home"
        >
          <CityBMark />
          <div className="leading-none">
            <p className="font-heading text-xl font-semibold tracking-[0.05em] text-foreground">
              CityB
            </p>
            <p className="text-[0.62rem] font-semibold tracking-[0.28em] text-muted-foreground uppercase">
              Aesthetic
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-border bg-card/70 p-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-4 py-2 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase transition hover:bg-secondary hover:text-foreground"
              activeOptions={{ exact: true }}
              activeProps={{ className: "bg-secondary text-foreground" }}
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
              "hidden rounded-full px-4 tracking-[0.16em] uppercase sm:inline-flex"
            )}
          >
            <RiPhoneLine data-icon="inline-start" />
            Call Us
          </a>
          <Link
            to="/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "rounded-full px-5 tracking-[0.16em] uppercase"
            )}
          >
            Book Appointment
          </Link>
          <details className="group relative lg:hidden">
            <summary
              className={cn(
                buttonVariants({ variant: "outline", size: "icon-lg" }),
                "list-none rounded-full [&::-webkit-details-marker]:hidden"
              )}
              aria-label="Open navigation"
            >
              <RiMenu3Line />
            </summary>
            <div className="absolute right-0 top-12 flex w-56 flex-col gap-1 rounded-lg border border-border bg-card p-2 shadow-[0_20px_70px_rgba(50,37,18,0.12)]">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-md px-3 py-2 text-sm font-semibold text-muted-foreground hover:bg-secondary hover:text-foreground"
                  activeOptions={{ exact: true }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}

function CityBMark() {
  return (
    <div className="relative flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm ring-1 ring-accent/50">
      <div className="absolute inset-1 rounded-full border border-accent/80" />
      <span className="relative font-heading text-2xl font-light leading-none text-accent">
        A
      </span>
      <span className="sr-only">CityB Aesthetic logo</span>
    </div>
  )
}
