import { RiArrowRightUpLine } from "@remixicon/react"
import { createFileRoute, Link } from "@tanstack/react-router"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Section } from "@/components/ui/section"
import { doctors } from "@/content/cityb"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Experts | CityB Aesthetic Clinic Port Harcourt" },
      {
        name: "description",
        content:
          "Meet the CityB Aesthetic Clinic medical aesthetics experts in Port Harcourt."
      }
    ]
  }),
  component: TeamPage
})

function TeamPage() {
  return (
    <Section
      animatedHeader
      eyebrow="Our medical aesthetics experts"
      title="Clinical expertise with a calm, patient-first approach."
      description="CityB speaks like a trusted aesthetic professional: expert, reassuring, refined and warm."
      className="pt-20 min-h-screen"
    >
      <div className="grid gap-8">
        {doctors.map((doctor, index) => (
          <article
            data-animate={index % 2 === 0 ? "slide-left" : "slide-right"}
            key={doctor.name}
            className="grid overflow-hidden rounded-lg border border-border bg-card md:grid-cols-[0.75fr_1.25fr]"
          >
            <img
              data-parallax="0.08"
              src={doctor.image}
              alt={doctor.name}
              className="h-full min-h-80 w-full object-cover will-change-transform"
            />
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <Badge className="w-fit">{doctor.title}</Badge>
              <h2 className="mt-4 font-heading text-4xl leading-tight">
                {doctor.name}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
                {doctor.bio}
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground">
                Each appointment begins with careful listening, medical review
                and a clear explanation of options so treatment decisions feel
                considered and never rushed.
              </p>
              <Link
                to="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mt-7 w-fit rounded-full px-6"
                )}
              >
                Book with our team
                <RiArrowRightUpLine data-icon="inline-end" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
