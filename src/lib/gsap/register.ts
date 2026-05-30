let registered = false

export async function ensureGsapScrollTrigger() {
  const [{ gsap: gsapCore }, ScrollTriggerModule] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger")
  ])

  if (!registered) {
    gsapCore.registerPlugin(ScrollTriggerModule.ScrollTrigger)
    registered = true
  }

  return {
    gsap: gsapCore,
    ScrollTrigger: ScrollTriggerModule.ScrollTrigger
  }
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") {
    return false
  }

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}
