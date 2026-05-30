import { type RefObject } from "react"
import { useGsapScroll } from "@/hooks/use-gsap-scroll"

type RevealOptions = {
  y?: number
  delay?: number
  stagger?: number
  selector?: string
}

/** @deprecated Use useGsapScroll with data-animate attributes instead. */
export function useGsapReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  options: RevealOptions = {}
) {
  useGsapScroll(ref, {
    selector: options.selector ?? "[data-animate], [data-reveal]"
  })
}
