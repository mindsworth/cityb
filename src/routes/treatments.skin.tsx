import { createFileRoute } from "@tanstack/react-router"
import { TreatmentCategoryPage } from "./-treatment-category"

export const Route = createFileRoute("/treatments/skin")({
  component: () => <TreatmentCategoryPage slug="skin" />
})
