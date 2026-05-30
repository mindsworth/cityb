import { Card } from "@/components/ui/card"
import type { ValuePoint } from "@/content/cityb"

export function ValueCard({ value }: { value: ValuePoint }) {
  const Icon = value.icon

  return (
    <Card className="rounded-2xl p-7 hover:-translate-y-0.5 hover:shadow-[var(--shadow-luxury-hover)]">
      <div className="flex size-12 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent">
        <Icon />
      </div>
      <h3 className="mt-6 font-heading text-3xl font-light leading-tight tracking-[-0.02em]">
        {value.title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        {value.description}
      </p>
    </Card>
  )
}
