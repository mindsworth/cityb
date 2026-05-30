import { type RefObject, useEffect } from "react"
import {
  ensureGsapScrollTrigger,
  prefersReducedMotion
} from "@/lib/gsap/register"
import {
  getScrollPreset,
  parseAnimationType,
  readElementAnimationType
} from "@/lib/gsap/scroll-presets"

type ScrollAnimationOptions = {
  start?: string
  selector?: string
}

const defaultSelector = "[data-animate], [data-reveal]"

export function useGsapScroll<T extends HTMLElement>(
  ref: RefObject<T | null>,
  options: ScrollAnimationOptions = {}
) {
  useEffect(() => {
    let revert = () => {}

    async function run() {
      if (!ref.current || typeof window === "undefined") {
        return
      }

      const { gsap } = await ensureGsapScrollTrigger()
      const scope = ref.current
      const selector = options.selector ?? defaultSelector
      const reducedMotion = prefersReducedMotion()

      const context = gsap.context(() => {
        if (reducedMotion) {
          gsap.set(scope.querySelectorAll(selector), {
            autoAlpha: 1,
            clearProps: "all"
          })
          return
        }

        scope.querySelectorAll("[data-animate-group]").forEach((group) => {
          const childSelector =
            group.getAttribute("data-animate-group") ||
            "[data-animate], [data-reveal]"
          const targets = group.querySelectorAll(childSelector)
          const type = parseAnimationType(
            group.getAttribute("data-animate-type")
          )
          const stagger = Number(
            group.getAttribute("data-animate-stagger") ?? 0.08
          )
          const preset = getScrollPreset(type)

          gsap.set(targets, preset.from)
          gsap.fromTo(targets, preset.from, {
            ...preset.to,
            stagger,
            delay: Number(group.getAttribute("data-animate-delay") ?? 0),
            scrollTrigger: {
              trigger: group,
              start: options.start ?? "top 84%",
              once: true
            }
          })
        })

        scope.querySelectorAll(selector).forEach((element) => {
          if (element.closest("[data-animate-group]")) {
            return
          }

          const type = readElementAnimationType(element)
          const preset = getScrollPreset(type)

          gsap.set(element, preset.from)
          gsap.fromTo(element, preset.from, {
            ...preset.to,
            delay: Number(element.getAttribute("data-animate-delay") ?? 0),
            scrollTrigger: {
              trigger: element,
              start: options.start ?? "top 86%",
              once: true
            }
          })
        })

        scope.querySelectorAll("[data-parallax]").forEach((element) => {
          const amount = Number(element.getAttribute("data-parallax") ?? 0.12)

          gsap.fromTo(
            element,
            { yPercent: -amount * 35 },
            {
              yPercent: amount * 35,
              ease: "none",
              scrollTrigger: {
                trigger: element.parentElement ?? element,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8
              }
            }
          )
        })
      }, scope)

      revert = () => context.revert()
    }

    run()

    return () => revert()
  }, [ref, options.selector, options.start])
}
