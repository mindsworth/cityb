import {
  RiArrowRightUpLine,
  RiMapPin2Line,
  RiPhoneLine,
  RiShieldStarLine
} from "@remixicon/react"
import { createFileRoute, Link } from "@tanstack/react-router"
import { useRef } from "react"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { DoctorCard } from "@/components/ui/doctor-card"
import { Hero } from "@/components/ui/hero"
import { Section } from "@/components/ui/section"
import { TestimonialCard } from "@/components/ui/testimonial-card"
import { TreatmentCard } from "@/components/ui/treatment-card"
import { ValueCard } from "@/components/ui/value-card"
import {
  brandPillars,
  clinic,
  doctors,
  testimonials,
  treatmentCategories,
  values
} from "@/content/cityb"
import { useGsapReveal } from "@/hooks/use-gsap-reveal"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CityB Aesthetic Clinic | Clinical Precision, Luxury Comfort" },
      {
        name: "description",
        content:
          "Book medical-grade aesthetic and skincare treatments at CityB Aesthetic Clinic in Port Harcourt, Nigeria."
      }
    ]
  }),
  component: HomePage
})

function HomePage() {
  const revealRef = useRef<HTMLDivElement>(null)
  useGsapReveal(revealRef, { selector: "[data-reveal]", stagger: 0.08, y: 24 })

  return (
    <>
      <Hero />
      <div ref={revealRef}>
        <Section
          eyebrow="About CityB Aesthetic Clinic"
          title="Clinical precision, luxury comfort and visible results."
          description="CityB Aesthetic Clinic is a premium beauty and wellness destination offering medically supervised aesthetic treatments, luxury skincare services and personalised transformation journeys."
        >
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div
              data-reveal
              className="flex flex-col gap-5 text-base leading-8 text-muted-foreground"
            >
              <p>
                Every treatment begins with understanding: your skin, your
                goals, your fears and your journey. The result is a calmer path
                to visible refinement, guided by expert care and clear
                aftercare.
              </p>
              <p>
                Whether you are restoring your glow, redefining contours or
                beginning a full confidence journey, CityB crafts results that
                look natural, feel authentic and last.
              </p>
            </div>
            <div data-reveal className="relative overflow-hidden rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1607008829749-c0f284a49894?auto=format&fit=crop&w=1300&q=84"
                alt="Aesthetic medicine consultation"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/88 to-transparent p-6 text-primary-foreground">
                <Badge className="border-white/15 bg-white/12 text-white">
                  <RiShieldStarLine data-icon="inline-start" />
                  Expert physicians
                </Badge>
                <p className="mt-4 max-w-lg font-heading text-3xl leading-tight">
                  Technology, restraint and medical judgment in one considered
                  experience.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section className="bg-secondary/55">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div data-reveal>
              <p className="text-[0.7rem] font-semibold tracking-[0.32em] text-muted-foreground uppercase">
                Brand foundation
              </p>
              <h2 className="mt-3 font-heading text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
                Expert, reassuring, refined and warm.
              </h2>
              <div className="mt-8 h-2 w-40 bg-accent" />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {brandPillars.map((pillar) => (
                <article
                  data-reveal
                  key={pillar.title}
                  className="rounded-lg border border-border bg-background/80 p-5"
                >
                  <p className="text-xs font-semibold tracking-[0.24em] text-muted-foreground uppercase">
                    {pillar.title}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-foreground/78">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Section>

        <Section
          eyebrow="Treatment overview"
          title="Curated care across facial aesthetics, skin health and body confidence."
          description="Three clear pathways make the clinic easy to explore while keeping every recommendation personalised, high-quality and safe."
          className="bg-secondary/45"
        >
          <div className="grid gap-6 lg:grid-cols-3">
            {treatmentCategories.map((category) => (
              <div data-reveal key={category.slug}>
                <TreatmentCard category={category} />
              </div>
            ))}
          </div>
        </Section>

        <Section
          eyebrow="Why clients trust CityB"
          title="Exceptional standards of safety, care and luxury."
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div data-reveal key={value.title}>
                <ValueCard value={value} />
              </div>
            ))}
          </div>
        </Section>

        <Section
          eyebrow="Our medical aesthetics experts"
          title="Experienced hands, measured recommendations."
          description="Meet the specialists behind the clinical judgment, warm education and personalised care that shape every treatment plan."
          className="bg-secondary/45"
        >
          <div className="grid gap-6 md:grid-cols-2">
            {doctors.map((doctor) => (
              <div data-reveal key={doctor.name}>
                <DoctorCard doctor={doctor} />
              </div>
            ))}
          </div>
        </Section>

        <Section className="bg-primary text-primary-foreground">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div data-reveal>
              <p className="text-xs font-semibold tracking-[0.3em] text-primary-foreground/58 uppercase">
                Client testimonials
              </p>
              <h2 className="mt-4 font-heading text-4xl leading-tight sm:text-5xl">
                Calm, professional and deeply personal.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-primary-foreground/68">
                Short notes from clients who value thoughtful attention,
                professional care and visible confidence.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {testimonials.map((testimonial) => (
                <div data-reveal key={testimonial.name}>
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section
          eyebrow="Contact & booking"
          title="Begin with a private appointment in Port Harcourt."
          description="Speak with the CityB Aesthetic Clinic team to schedule a consultation, ask about treatment suitability or plan your next visit."
        >
          <div
            data-reveal
            className="grid gap-6 rounded-lg border border-border bg-card p-6 md:grid-cols-3"
          >
            <div>
              <RiMapPin2Line className="text-muted-foreground" />
              <p className="mt-3 text-sm font-semibold">Visit us</p>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {clinic.address}
              </p>
            </div>
            <div>
              <RiPhoneLine className="text-muted-foreground" />
              <p className="mt-3 text-sm font-semibold">Call</p>
              <a
                href={clinic.phoneHref}
                className="mt-2 block text-sm leading-7 text-muted-foreground hover:text-foreground"
              >
                {clinic.phone}
              </a>
            </div>
            <div className="flex flex-col justify-end gap-3">
              <Link
                to="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 rounded-full px-6"
                )}
              >
                Book Appointment
                <RiArrowRightUpLine data-icon="inline-end" />
              </Link>
              <a
                href={clinic.phoneHref}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 rounded-full px-6"
                )}
              >
                Call Us
              </a>
            </div>
          </div>
        </Section>
      </div>
    </>
  )
}
