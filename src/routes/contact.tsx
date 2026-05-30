import {
  RiMailLine,
  RiMapPin2Line,
  RiPhoneLine,
  RiTimeLine
} from "@remixicon/react"
import { createFileRoute } from "@tanstack/react-router"
import type { HTMLAttributes, ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/ui/section"
import { clinic } from "@/content/cityb"

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Booking | CityB Aesthetic Clinic Port Harcourt" },
      {
        name: "description",
        content:
          "Contact CityB Aesthetic Clinic in Port Harcourt to book an appointment or enquire about skin, facial aesthetics and body confidence treatments."
      }
    ]
  }),
  component: ContactPage
})

function ContactPage() {
  return (
    <Section
      animatedHeader
      eyebrow="Contact & booking"
      title="Schedule a private CityB Aesthetic Clinic appointment."
      description="For bookings, treatment questions or clinic directions, reach the team using the details below."
      className="pt-20 min-h-screen"
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div
          data-animate="slide-right"
          className="luxury-surface rounded-2xl p-6 sm:p-8"
        >
          <h2 className="font-heading text-4xl font-light">Clinic details</h2>
          <div
            data-animate-group
            data-animate-type="fade-up"
            data-animate-stagger="0.07"
            className="mt-8 grid gap-6"
          >
            <ContactRow
              data-animate
              icon={<RiMapPin2Line />}
              label="Address"
              value={clinic.address}
            />
            <ContactRow
              data-animate
              icon={<RiPhoneLine />}
              label="Phone"
              value={clinic.phone}
              href={clinic.phoneHref}
            />
            <ContactRow
              data-animate
              icon={<RiMailLine />}
              label="Email"
              value={clinic.email}
              href={clinic.emailHref}
            />
            <div data-animate className="flex gap-4">
              <RiTimeLine className="mt-1 shrink-0 text-muted-foreground" />
              <div>
                <p className="text-sm font-semibold">Opening hours</p>
                <div className="mt-2 flex flex-col gap-2 text-sm text-muted-foreground">
                  {clinic.hours.map(([day, hours]) => (
                    <p key={day} className="flex justify-between gap-8">
                      <span>{day}</span>
                      <span>{hours}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button className="h-12 rounded-full px-6">Book Appointment</Button>
            <a
              href={clinic.phoneHref}
              className="inline-flex h-12 items-center justify-center rounded-full border border-border px-6 text-sm font-medium transition hover:bg-secondary"
            >
              Call Us
            </a>
          </div>
        </div>

        <form
          data-animate="slide-left"
          className="luxury-surface rounded-2xl bg-secondary/25 p-6 sm:p-8"
        >
          <h2 className="font-heading text-4xl font-light">
            Request a call back
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Share a few details and the clinic team can help match you with the
            right consultation pathway.
          </p>
          <div
            data-animate-group
            data-animate-type="fade-in"
            data-animate-stagger="0.06"
            data-animate-delay="0.1"
            className="mt-8 grid gap-4"
          >
            <label
              data-animate
              className="flex flex-col gap-2 text-sm font-medium"
            >
              Full name
              <input
                className="h-12 rounded-md border border-input bg-background px-4 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
                placeholder="Your name"
              />
            </label>
            <label
              data-animate
              className="flex flex-col gap-2 text-sm font-medium"
            >
              Phone or email
              <input
                className="h-12 rounded-md border border-input bg-background px-4 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
                placeholder="How should we reach you?"
              />
            </label>
            <label
              data-animate
              className="flex flex-col gap-2 text-sm font-medium"
            >
              Treatment interest
              <select className="h-12 rounded-md border border-input bg-background px-4 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/20">
                <option>Injectables</option>
                <option>Skin</option>
                <option>Body</option>
                <option>General consultation</option>
              </select>
            </label>
            <label
              data-animate
              className="flex flex-col gap-2 text-sm font-medium"
            >
              Message
              <textarea
                className="min-h-32 rounded-md border border-input bg-background px-4 py-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
                placeholder="Tell us what you would like to improve or ask."
              />
            </label>
            <Button
              data-animate
              className="mt-2 h-12 rounded-full px-6"
              type="submit"
            >
              Send enquiry
            </Button>
          </div>
        </form>
      </div>
    </Section>
  )
}

function ContactRow({
  icon,
  label,
  value,
  href,
  ...props
}: {
  icon: ReactNode
  label: string
  value: string
  href?: string
} & HTMLAttributes<HTMLDivElement>) {
  return (
    <div className="flex gap-4" {...props}>
      <span className="mt-1 shrink-0 text-muted-foreground">{icon}</span>
      <div>
        <p className="text-sm font-semibold">{label}</p>
        {href ? (
          <a
            href={href}
            className="mt-2 block text-sm leading-7 text-muted-foreground hover:text-foreground"
          >
            {value}
          </a>
        ) : (
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            {value}
          </p>
        )}
      </div>
    </div>
  )
}
