import { createFileRoute } from "@tanstack/react-router"
import { TreatmentCategoryPage } from "./-treatment-category"

export const Route = createFileRoute("/treatments/injectables")({
  component: () => <TreatmentCategoryPage slug="injectables" />
})
