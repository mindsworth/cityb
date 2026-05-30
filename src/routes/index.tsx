import {
  RiArrowRightUpLine,
  RiMapPin2Line,
  RiPhoneLine,
  RiShieldStarLine
} from "@remixicon/react"
import { createFileRoute, Link } from "@tanstack/react-router"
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
  return (
    <>
      <Hero />
      <Section
        animatedHeader
        eyebrow="About CityB Aesthetic Clinic"
        title="Clinical precision, luxury comfort and visible results."
        description="CityB Aesthetic Clinic is a premium beauty and wellness destination offering medically supervised aesthetic treatments, luxury skincare services and personalised transformation journeys."
      >
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div
            data-animate="slide-right"
            className="flex flex-col gap-5 text-base leading-8 text-muted-foreground"
          >
            <p>
              Every treatment begins with understanding: your skin, your goals,
              your fears and your journey. The result is a calmer path to
              visible refinement, guided by expert care and clear aftercare.
            </p>
            <p>
              Whether you are restoring your glow, redefining contours or
              beginning a full confidence journey, CityB crafts results that
              look natural, feel authentic and last.
            </p>
          </div>
          <div
            data-animate="image-reveal"
            className="relative overflow-hidden rounded-2xl ring-1 ring-border/50"
          >
            <img
              data-parallax="0.1"
              src="https://images.unsplash.com/photo-1607008829749-c0f284a49894?auto=format&fit=crop&w=1300&q=84"
              alt="Aesthetic medicine consultation"
              className="aspect-[16/10] w-full object-cover will-change-transform"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/92 via-foreground/40 to-transparent p-7 text-background">
              <Badge className="border-background/18 bg-background/10 text-background">
                <RiShieldStarLine data-icon="inline-start" />
                Expert physicians
              </Badge>
              <p className="mt-4 max-w-lg font-heading text-3xl font-light leading-tight">
                Technology, restraint and medical judgment in one considered
                experience.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section variant="muted">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div data-animate="rise">
            <div className="flex items-center gap-3">
              <span aria-hidden className="luxury-divider" />
              <p className="luxury-eyebrow">Brand foundation</p>
            </div>
            <h2 className="mt-5 font-heading text-4xl font-light leading-[1.05] tracking-[-0.02em] text-foreground sm:text-5xl">
              Expert, reassuring, refined and warm.
            </h2>
            <div className="mt-8 h-px w-24 bg-accent/70" />
          </div>
          <div
            data-animate-group
            data-animate-type="fade-up"
            data-animate-stagger="0.09"
            className="grid gap-4 md:grid-cols-3"
          >
            {brandPillars.map((pillar) => (
              <article
                data-animate
                key={pillar.title}
                className="luxury-surface rounded-2xl p-5"
              >
                <p className="luxury-eyebrow text-muted-foreground">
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
        animatedHeader
        eyebrow="Treatment overview"
        title="Curated care across facial aesthetics, skin health and body confidence."
        description="Three clear pathways make the clinic easy to explore while keeping every recommendation personalised, high-quality and safe."
        className="border-y border-border/50 bg-secondary/25"
      >
        <div
          data-animate-group
          data-animate-type="scale-in"
          data-animate-stagger="0.12"
          className="grid gap-6 lg:grid-cols-3"
        >
          {treatmentCategories.map((category) => (
            <div data-animate key={category.slug}>
              <TreatmentCard category={category} />
            </div>
          ))}
        </div>
      </Section>

      <Section
        animatedHeader
        eyebrow="Why clients trust CityB"
        title="Exceptional standards of safety, care and luxury."
      >
        <div
          data-animate-group
          data-animate-type="blur-in"
          data-animate-stagger="0.08"
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {values.map((value) => (
            <div data-animate key={value.title}>
              <ValueCard value={value} />
            </div>
          ))}
        </div>
      </Section>

      <Section
        animatedHeader
        eyebrow="Our medical aesthetics experts"
        title="Experienced hands, measured recommendations."
        description="Meet the specialists behind the clinical judgment, warm education and personalised care that shape every treatment plan."
        className="border-y border-border/50 bg-secondary/25"
      >
        <div className="grid gap-6 md:grid-cols-2">
          {doctors.map((doctor, index) => (
            <div
              data-animate={index % 2 === 0 ? "slide-left" : "slide-right"}
              key={doctor.name}
            >
              <DoctorCard doctor={doctor} />
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-foreground text-background">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
          <div data-animate="rise">
            <div className="flex items-center gap-3">
              <span aria-hidden className="luxury-divider bg-background/35" />
              <p className="text-[0.64rem] font-semibold tracking-[0.34em] text-background/55 uppercase">
                Client testimonials
              </p>
            </div>
            <h2 className="mt-5 font-heading text-4xl font-light leading-[1.05] sm:text-5xl">
              Calm, professional and deeply personal.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-background/68">
              Short notes from clients who value thoughtful attention,
              professional care and visible confidence.
            </p>
          </div>
          <div
            data-animate-group
            data-animate-type="fade-in"
            data-animate-stagger="0.14"
            className="grid gap-4 md:grid-cols-2"
          >
            {testimonials.map((testimonial) => (
              <div data-animate key={testimonial.name}>
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        animatedHeader
        eyebrow="Contact & booking"
        title="Begin with a private appointment in Port Harcourt."
        description="Speak with the CityB Aesthetic Clinic team to schedule a consultation, ask about treatment suitability or plan your next visit."
      >
        <div
          data-animate="scale-in"
          className="luxury-surface grid gap-6 rounded-2xl p-7 md:grid-cols-3"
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
    </>
  )
}
