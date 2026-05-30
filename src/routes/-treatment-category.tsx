import { RiArrowRightUpLine } from "@remixicon/react"
import { Link } from "@tanstack/react-router"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Section } from "@/components/ui/section"
import { type TreatmentCategory, treatmentCategories } from "@/content/cityb"
import { cn } from "@/lib/utils"

export function TreatmentCategoryPage({
  slug
}: {
  slug: TreatmentCategory["slug"]
}) {
  const category = treatmentCategories.find((item) => item.slug === slug)

  if (!category) {
    return null
  }

  return (
    <Section
      animatedHeader
      eyebrow={category.eyebrow}
      title={`${category.title} at CityB Aesthetic Clinic`}
      description={category.description}
      className="pt-20"
    >
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <img
          data-animate="image-reveal"
          data-parallax="0.12"
          src={category.heroImage}
          alt={`${category.title} treatments`}
          className="aspect-[4/5] w-full rounded-lg object-cover will-change-transform"
        />
        <div
          data-animate-group
          data-animate-type="fade-up"
          data-animate-stagger="0.09"
          className="flex flex-col gap-4"
        >
          {category.treatments.map((treatment) => (
            <article
              data-animate
              key={treatment.name}
              className="rounded-lg border border-border bg-card p-5"
            >
              <Badge>{category.title}</Badge>
              <h2 className="mt-4 font-heading text-3xl">{treatment.name}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {treatment.description}
              </p>
            </article>
          ))}
          <Link
            data-animate
            to="/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-2 w-fit rounded-full px-6"
            )}
          >
            Book Appointment
            <RiArrowRightUpLine data-icon="inline-end" />
          </Link>
        </div>
      </div>
    </Section>
  )
}
