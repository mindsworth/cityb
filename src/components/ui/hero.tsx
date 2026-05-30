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
      className="relative min-h-[calc(100svh-4.75rem)] overflow-hidden"
    >
      <img
        data-parallax="0.18"
        src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1800&q=86"
        alt="Luxury aesthetic clinic treatment room"
        className="absolute inset-0 h-[115%] w-full scale-105 object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(18,16,14,0.88)_0%,rgba(18,16,14,0.58)_42%,rgba(18,16,14,0.18)_68%,rgba(18,16,14,0.42)_100%),linear-gradient(180deg,rgba(18,16,14,0.08),rgba(18,16,14,0.62))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(184,146,63,0.16),transparent_42%)]" />
      <div className="relative mx-auto flex min-h-[calc(100svh-4.75rem)] w-full max-w-7xl items-end px-5 pb-16 pt-20 sm:items-center sm:px-8 sm:py-16 lg:px-12">
        <div className="max-w-3xl text-white">
          <Badge
            data-hero-animate
            className="border-white/18 bg-white/10 text-white backdrop-blur-md"
          >
            <RiMapPin2Line data-icon="inline-start" />
            {clinic.location}
          </Badge>
          <p
            data-hero-animate
            className="mt-8 max-w-xl text-[0.68rem] font-semibold tracking-[0.38em] text-white/72 uppercase"
          >
            {clinic.brandLine}
          </p>
          <h1
            data-hero-animate
            className="mt-4 font-heading text-5xl font-light leading-[0.98] tracking-[-0.03em] sm:text-6xl lg:text-[4.75rem]"
          >
            Welcome to <span className="font-medium italic">CityB</span>{" "}
            Aesthetic Clinic
          </h1>
          <p
            data-hero-animate
            className="mt-6 max-w-2xl text-base leading-8 text-white/76 sm:text-lg"
          >
            Medical-grade expertise, serene luxury and personalised
            transformation journeys for skin, confidence and identity.
          </p>
          <div
            data-hero-animate
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              to="/contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-full bg-accent px-7 text-accent-foreground shadow-[0_16px_40px_rgba(184,146,63,0.28)] transition duration-500 hover:bg-accent/92"
              )}
            >
              Book Appointment
              <RiArrowRightUpLine data-icon="inline-end" />
            </Link>
            <a
              href={clinic.phoneHref}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 rounded-full border-white/28 bg-white/8 px-7 text-white backdrop-blur-sm transition duration-500 hover:bg-white/14"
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
