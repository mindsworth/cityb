import { Card } from "@/components/ui/card"
import type { ValuePoint } from "@/content/cityb"

export function ValueCard({ value }: { value: ValuePoint }) {
  const Icon = value.icon

  return (
    <Card className="rounded-lg p-6">
      <div className="flex size-11 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Icon />
      </div>
      <h3 className="mt-5 font-heading text-3xl leading-tight">
        {value.title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        {value.description}
      </p>
    </Card>
  )
}
