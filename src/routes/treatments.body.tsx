import { createFileRoute } from "@tanstack/react-router"
import { TreatmentCategoryPage } from "./-treatment-category"

export const Route = createFileRoute("/treatments/body")({
  component: () => <TreatmentCategoryPage slug="body" />
})
