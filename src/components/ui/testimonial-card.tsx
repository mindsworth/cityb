import type { Testimonial } from "@/content/cityb"

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="rounded-2xl border border-background/12 bg-background/6 p-7 backdrop-blur-sm">
      <blockquote className="font-heading text-2xl font-light leading-snug text-background">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-5 text-[0.64rem] font-semibold tracking-[0.26em] text-background/60 uppercase">
        {testimonial.name}
      </figcaption>
    </figure>
  )
}
