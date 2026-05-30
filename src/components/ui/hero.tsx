import {
  RiArrowRightUpLine,
  RiMapPin2Line,
  RiPhoneLine
} from "@remixicon/react"
import { Link } from "@tanstack/react-router"
import { useRef } from "react"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { clinic } from "@/content/cityb"
import { useGsapHero } from "@/hooks/use-gsap-hero"
import { cn } from "@/lib/utils"

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  useGsapHero(ref)

  return (
    <section
      ref={ref}
      className="relative min-h-[calc(100svh-5rem)] overflow-hidden"
    >
      <img
        data-parallax="0.18"
        src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1800&q=86"
        alt="Luxury aesthetic clinic treatment room"
        className="absolute inset-0 h-[115%] w-full object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(32,27,22,0.82),rgba(32,27,22,0.52)_45%,rgba(32,27,22,0.08)),linear-gradient(180deg,rgba(32,27,22,0.12),rgba(32,27,22,0.52))]" />
      <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-7xl items-center px-5 py-16 sm:px-8 lg:px-12">
        <div className="max-w-3xl text-white">
          <Badge
            data-hero-animate
            className="border-white/20 bg-white/12 text-white backdrop-blur"
          >
            <RiMapPin2Line data-icon="inline-start" />
            {clinic.location}
          </Badge>
          <p
            data-hero-animate
            className="mt-8 text-xs font-semibold tracking-[0.35em] text-white/70 uppercase"
          >
            {clinic.brandLine}
          </p>
          <h1
            data-hero-animate
            className="mt-3 font-heading text-5xl font-bold leading-none tracking-normal sm:text-6xl lg:text-7xl"
          >
            Welcome to CityB Aesthetic Clinic
          </h1>
          <p
            data-hero-animate
            className="mt-6 max-w-2xl text-base leading-8 text-white/78 sm:text-lg"
          >
            Medical-grade expertise, serene luxury and personalised
            transformation journeys for skin, confidence and identity.
          </p>
          <div data-hero-animate className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-full bg-accent px-6 text-accent-foreground hover:bg-accent/90"
              )}
            >
              Book Appointment
              <RiArrowRightUpLine data-icon="inline-end" />
            </Link>
            <a
              href={clinic.phoneHref}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 rounded-full border-white/30 bg-white/10 px-6 text-white hover:bg-white/18"
              )}
            >
              <RiPhoneLine data-icon="inline-start" />
              Call Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
