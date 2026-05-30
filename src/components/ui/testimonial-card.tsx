import type { Testimonial } from "@/content/cityb"

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="rounded-lg border border-background/10 bg-background/8 p-6">
      <blockquote className="font-heading text-2xl leading-snug text-background">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-5 text-xs font-semibold tracking-[0.22em] text-background/65 uppercase">
        {testimonial.name}
      </figcaption>
    </figure>
  )
}
