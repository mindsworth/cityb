import {
  RiInstagramLine,
  RiMailLine,
  RiMapPin2Line,
  RiPhoneLine
} from "@remixicon/react"
import { Link } from "@tanstack/react-router"
import { clinic } from "@/content/cityb"

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-12">
        <div>
          <p className="font-heading text-4xl font-semibold tracking-tight">
            CityB Aesthetic Clinic
          </p>
          <p className="mt-4 max-w-md text-sm leading-7 text-primary-foreground/70">
            A premium beauty and wellness destination in Port Harcourt, blending
            clinical precision, luxury comfort and visible results.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-sm text-primary-foreground/72">
          <p className="text-xs font-semibold tracking-[0.24em] text-primary-foreground uppercase">
            Visit
          </p>
          <p className="flex gap-3">
            <RiMapPin2Line className="mt-1 shrink-0" />
            <span>{clinic.address}</span>
          </p>
          <a
            className="flex gap-3 hover:text-primary-foreground"
            href={clinic.phoneHref}
          >
            <RiPhoneLine />
            <span>{clinic.phone}</span>
          </a>
          <a
            className="flex gap-3 hover:text-primary-foreground"
            href={clinic.emailHref}
          >
            <RiMailLine />
            <span>{clinic.email}</span>
          </a>
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold tracking-[0.24em] uppercase">
            Explore
          </p>
          <Link
            to="/treatments"
            className="text-sm text-primary-foreground/72 hover:text-primary-foreground"
          >
            Treatments
          </Link>
          <Link
            to="/team"
            className="text-sm text-primary-foreground/72 hover:text-primary-foreground"
          >
            Our Experts
          </Link>
          <Link
            to="/contact"
            className="text-sm text-primary-foreground/72 hover:text-primary-foreground"
          >
            Contact & Booking
          </Link>
          <a
            href={`https://${clinic.website}`}
            className="mt-2 inline-flex items-center gap-2 text-sm text-primary-foreground/72 hover:text-primary-foreground"
          >
            <RiInstagramLine />
            CityB Links
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-primary-foreground/55">
        © {new Date().getFullYear()} CityB Aesthetic Clinic. All rights
        reserved.
      </div>
    </footer>
  )
}
