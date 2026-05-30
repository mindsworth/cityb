import { RiArrowRightUpLine } from "@remixicon/react"
import { Link } from "@tanstack/react-router"
import { Card } from "@/components/ui/card"
import type { Doctor } from "@/content/cityb"

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <Card className="overflow-hidden rounded-lg">
      <img
        src={doctor.image}
        alt={doctor.name}
        className="aspect-[4/3] w-full object-cover"
      />
      <div className="p-6">
        <p className="text-[0.68rem] font-semibold tracking-[0.24em] text-muted-foreground uppercase">
          {doctor.title}
        </p>
        <h3 className="mt-2 font-heading text-3xl leading-tight">
          {doctor.name}
        </h3>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {doctor.bio}
        </p>
        <Link
          to="/team"
          className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-primary uppercase"
        >
          View full profile
          <RiArrowRightUpLine data-icon="inline-end" />
        </Link>
      </div>
    </Card>
  )
}
