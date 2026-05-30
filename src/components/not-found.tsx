import { RiArrowLeftLine } from "@remixicon/react"
import { Link } from "@tanstack/react-router"
import { buttonVariants } from "@/components/ui/button"
import { Section } from "@/components/ui/section"
import { cn } from "@/lib/utils"

export function NotFoundPage() {
  return (
    <Section
      eyebrow="404"
      title="This page could not be found."
      description="The page you are looking for may have been moved, removed, or never existed."
      className="min-h-[50vh] pt-20"
    >
      <div data-animate="fade-up" className="flex flex-wrap gap-3">
        <Link to="/" className={cn(buttonVariants({ size: "lg" }))}>
          Return home
        </Link>
        <button
          type="button"
          onClick={() => window.history.back()}
          className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
        >
          <RiArrowLeftLine />
          Go back
        </button>
      </div>
    </Section>
  )
}
