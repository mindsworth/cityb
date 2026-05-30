export type ScrollAnimationType =
  | "fade-up"
  | "fade-in"
  | "rise"
  | "slide-left"
  | "slide-right"
  | "blur-in"
  | "scale-in"
  | "image-reveal"
  | "line-grow"

type Preset = {
  from: Record<string, unknown>
  to: Record<string, unknown>
}

const luxuryEase = "power2.out"
const luxuryEaseSlow = "power1.out"

export function getScrollPreset(type: ScrollAnimationType): Preset {
  switch (type) {
    case "fade-in":
      return {
        from: { autoAlpha: 0 },
        to: { autoAlpha: 1, duration: 1.15, ease: luxuryEaseSlow }
      }
    case "rise":
      return {
        from: { autoAlpha: 0, y: 44 },
        to: { autoAlpha: 1, y: 0, duration: 1.35, ease: luxuryEaseSlow }
      }
    case "slide-left":
      return {
        from: { autoAlpha: 0, x: 36 },
        to: { autoAlpha: 1, x: 0, duration: 1.2, ease: luxuryEase }
      }
    case "slide-right":
      return {
        from: { autoAlpha: 0, x: -36 },
        to: { autoAlpha: 1, x: 0, duration: 1.2, ease: luxuryEase }
      }
    case "blur-in":
      return {
        from: { autoAlpha: 0, y: 18, filter: "blur(10px)" },
        to: {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.25,
          ease: luxuryEaseSlow
        }
      }
    case "scale-in":
      return {
        from: { autoAlpha: 0, scale: 0.96, y: 12 },
        to: { autoAlpha: 1, scale: 1, y: 0, duration: 1.1, ease: luxuryEase }
      }
    case "image-reveal":
      return {
        from: { autoAlpha: 0, scale: 1.06, y: 20 },
        to: {
          autoAlpha: 1,
          scale: 1,
          y: 0,
          duration: 1.45,
          ease: luxuryEaseSlow
        }
      }
    case "line-grow":
      return {
        from: { scaleX: 0, autoAlpha: 0.4, transformOrigin: "left center" },
        to: { scaleX: 1, autoAlpha: 1, duration: 1.1, ease: luxuryEaseSlow }
      }
    default:
      return {
        from: { autoAlpha: 0, y: 26 },
        to: { autoAlpha: 1, y: 0, duration: 1.05, ease: luxuryEase }
      }
  }
}

export function parseAnimationType(
  value: string | null | undefined
): ScrollAnimationType {
  const allowed: ScrollAnimationType[] = [
    "fade-up",
    "fade-in",
    "rise",
    "slide-left",
    "slide-right",
    "blur-in",
    "scale-in",
    "image-reveal",
    "line-grow"
  ]

  if (value && allowed.includes(value as ScrollAnimationType)) {
    return value as ScrollAnimationType
  }

  return "fade-up"
}

export function readElementAnimationType(
  element: Element
): ScrollAnimationType {
  return parseAnimationType(
    element.getAttribute("data-animate") ??
      (element.hasAttribute("data-reveal") ? "fade-up" : null)
  )
}
