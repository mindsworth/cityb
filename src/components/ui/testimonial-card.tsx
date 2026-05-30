import type { Testimonial } from "@/content/cityb"

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="rounded-lg border border-white/10 bg-white/8 p-6">
      <blockquote className="font-heading text-2xl leading-snug text-primary-foreground">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-5 text-xs font-semibold tracking-[0.22em] text-primary-foreground/65 uppercase">
        {testimonial.name}
      </figcaption>
    </figure>
  )
}
