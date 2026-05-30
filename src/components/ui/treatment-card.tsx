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
    <Card className="group overflow-hidden rounded-2xl hover:-translate-y-1 hover:shadow-[var(--shadow-luxury-hover)]">
      <div className="relative h-60 overflow-hidden">
        <div
          className="h-full w-full scale-105 bg-cover bg-center transition duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url(${category.heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
      </div>
      <CardHeader>
        <Badge className="w-fit">{category.eyebrow}</Badge>
        <CardTitle>{category.title}</CardTitle>
        <CardDescription>{category.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {category.treatments.slice(0, 6).map((treatment) => (
            <Badge
              key={treatment.name}
              className="border-border/60 bg-muted/50 tracking-normal text-muted-foreground normal-case"
            >
              {treatment.name}
            </Badge>
          ))}
        </div>
        <Link to="/treatments" className="luxury-link mt-6">
          View all treatments
          <RiArrowRightUpLine className="size-3.5" />
        </Link>
      </CardContent>
    </Card>
  )
}
