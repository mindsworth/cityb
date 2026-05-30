import { RiArrowRightUpLine } from "@remixicon/react"
import { Link } from "@tanstack/react-router"
import { Card } from "@/components/ui/card"
import type { Doctor } from "@/content/cityb"

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <Card className="group overflow-hidden rounded-2xl hover:-translate-y-1 hover:shadow-[var(--shadow-luxury-hover)]">
      <div className="overflow-hidden">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <p className="luxury-eyebrow">{doctor.title}</p>
        <h3 className="mt-3 font-heading text-3xl font-light leading-tight tracking-[-0.02em]">
          {doctor.name}
        </h3>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {doctor.bio}
        </p>
        <Link to="/team" className="luxury-link mt-5">
          View full profile
          <RiArrowRightUpLine className="size-3.5" />
        </Link>
      </div>
    </Card>
  )
}
