import { RiArrowRightUpLine } from "@remixicon/react"
import { Link } from "@tanstack/react-router"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card"
import type { TreatmentCategory } from "@/content/cityb"

export function TreatmentCard({ category }: { category: TreatmentCategory }) {
  return (
    <Card className="group overflow-hidden rounded-lg transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(50,37,18,0.1)]">
      <div
        className="h-56 bg-cover bg-center"
        style={{ backgroundImage: `url(${category.heroImage})` }}
      />
      <CardHeader>
        <Badge className="w-fit">{category.eyebrow}</Badge>
        <CardTitle>{category.title}</CardTitle>
        <CardDescription>{category.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {category.treatments.slice(0, 6).map((treatment) => (
            <Badge key={treatment.name} className="tracking-normal normal-case">
              {treatment.name}
            </Badge>
          ))}
        </div>
        <Link
          to="/treatments"
          className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-primary uppercase"
        >
          View all treatments
          <RiArrowRightUpLine data-icon="inline-end" />
        </Link>
      </CardContent>
    </Card>
  )
}
