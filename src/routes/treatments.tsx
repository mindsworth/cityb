import { RiArrowRightUpLine } from "@remixicon/react"
import { createFileRoute, Link } from "@tanstack/react-router"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Section } from "@/components/ui/section"
import { treatmentCategories } from "@/content/cityb"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/treatments")({
  head: () => ({
    meta: [
      { title: "Treatments | CityB Aesthetic Clinic Port Harcourt" },
      {
        name: "description",
        content:
          "Explore CityB Aesthetic Clinic treatments across facial aesthetics, skin health and body confidence in Port Harcourt."
      }
    ]
  }),
  component: TreatmentsPage
})

function TreatmentsPage() {
  return (
    <>
      <Section
        animatedHeader
        eyebrow="Treatments"
        title="A curated treatment menu, organized around your goals."
        description="Browse the core CityB pathways: facial aesthetics for refinement, skin health for clarity and renewal, and body confidence for contour and restoration."
        className="pt-20"
      >
        <div
          data-animate-group
          data-animate-type="scale-in"
          data-animate-stagger="0.1"
          className="grid gap-4 md:grid-cols-3"
        >
          {treatmentCategories.map((category) => (
            <a
              data-animate
              key={category.slug}
              href={`#${category.slug}`}
              className="rounded-lg border border-border bg-card p-5 transition hover:-translate-y-1 hover:shadow-[0_20px_70px_rgba(50,37,18,0.08)]"
            >
              <Badge>{category.eyebrow}</Badge>
              <h2 className="mt-4 font-heading text-3xl">{category.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {category.description}
              </p>
            </a>
          ))}
        </div>
      </Section>

      {treatmentCategories.map((category, index) => (
        <Section
          key={category.slug}
          id={category.slug}
          animatedHeader
          eyebrow={category.eyebrow}
          title={category.title}
          description={category.description}
          className={index % 2 === 0 ? "bg-secondary/45" : undefined}
        >
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
            <img
              data-animate="image-reveal"
              data-parallax="0.1"
              src={category.heroImage}
              alt={`${category.title} treatments at CityB Aesthetic Clinic`}
              className="aspect-[4/5] w-full rounded-lg object-cover will-change-transform"
            />
            <div
              data-animate-group
              data-animate-type="blur-in"
              data-animate-stagger="0.07"
              className="grid gap-4 sm:grid-cols-2"
            >
              {category.treatments.map((treatment) => (
                <article
                  data-animate
                  key={treatment.name}
                  className="rounded-lg border border-border bg-card p-5"
                >
                  <h3 className="font-heading text-2xl">{treatment.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {treatment.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
          <Link
            data-animate="fade-up"
            data-animate-delay="0.08"
            to="/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "w-fit rounded-full px-6"
            )}
          >
            Book a consultation
            <RiArrowRightUpLine data-icon="inline-end" />
          </Link>
        </Section>
      ))}
    </>
  )
}
