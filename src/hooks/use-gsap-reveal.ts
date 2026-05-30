import { type RefObject, useEffect } from "react"

type RevealOptions = {
  y?: number
  delay?: number
  stagger?: number
  selector?: string
}

export function useGsapReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  options: RevealOptions = {}
) {
  useEffect(() => {
    let cleanup = () => {}

    async function run() {
      if (!ref.current || typeof window === "undefined") {
        return
      }

      const [{ gsap }, ScrollTriggerModule] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger")
      ])
      const ScrollTrigger = ScrollTriggerModule.ScrollTrigger
      gsap.registerPlugin(ScrollTrigger)

      const targets = options.selector
        ? ref.current.querySelectorAll(options.selector)
        : [ref.current]

      const animation = gsap.fromTo(
        targets,
        { autoAlpha: 0, y: options.y ?? 28 },
        {
          autoAlpha: 1,
          y: 0,
          delay: options.delay ?? 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: options.stagger ?? 0.08,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 82%",
            once: true
          }
        }
      )

      cleanup = () => {
        animation.kill()
        ScrollTrigger.getAll().forEach((trigger) => {
          trigger.kill()
        })
      }
    }

    run()

    return () => cleanup()
  }, [ref, options.delay, options.selector, options.stagger, options.y])
}
