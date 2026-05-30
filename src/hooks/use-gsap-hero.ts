import { type RefObject, useEffect } from "react"
import {
  ensureGsapScrollTrigger,
  prefersReducedMotion
} from "@/lib/gsap/register"

type HeroAnimationOptions = {
  selector?: string
  parallaxSelector?: string
}

export function useGsapHero<T extends HTMLElement>(
  ref: RefObject<T | null>,
  options: HeroAnimationOptions = {}
) {
  useEffect(() => {
    let revert = () => {}

    async function run() {
      if (!ref.current || typeof window === "undefined") {
        return
      }

      const { gsap } = await ensureGsapScrollTrigger()
      const scope = ref.current
      const selector = options.selector ?? "[data-hero-animate]"
      const parallaxSelector = options.parallaxSelector ?? "[data-parallax]"
      const reducedMotion = prefersReducedMotion()

      const context = gsap.context(() => {
        const targets = scope.querySelectorAll(selector)

        if (reducedMotion) {
          gsap.set(targets, { autoAlpha: 1, y: 0, filter: "none" })
          return
        }

        gsap.fromTo(
          targets,
          { autoAlpha: 0, y: 42, filter: "blur(8px)" },
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.35,
            ease: "power2.out",
            stagger: 0.11,
            delay: 0.15
          }
        )

        scope.querySelectorAll(parallaxSelector).forEach((element) => {
          gsap.to(element, {
            yPercent: 12,
            ease: "none",
            scrollTrigger: {
              trigger: scope,
              start: "top top",
              end: "bottom top",
              scrub: 0.6
            }
          })
        })
      }, scope)

      revert = () => context.revert()
    }

    run()

    return () => revert()
  }, [ref, options.parallaxSelector, options.selector])
}
