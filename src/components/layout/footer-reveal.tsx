import { useLayoutEffect, useRef, useState } from "react"
import { Footer } from "@/components/layout/footer"

export function FooterReveal({ children }: { children: React.ReactNode }) {
  const footerRef = useRef<HTMLElement>(null)
  const [footerHeight, setFooterHeight] = useState(0)

  useLayoutEffect(() => {
    const footer = footerRef.current
    if (!footer) {
      return
    }

    const updateHeight = () => {
      setFooterHeight(footer.offsetHeight)
    }

    updateHeight()

    const observer = new ResizeObserver(updateHeight)
    observer.observe(footer)
    window.addEventListener("resize", updateHeight)

    return () => {
      observer.disconnect()
      window.removeEventListener("resize", updateHeight)
    }
  }, [])

  return (
    <>
      <div
        className="relative z-10 mb-128 bg-background sm:mb-152 lg:mb-144"
        style={footerHeight > 0 ? { marginBottom: footerHeight } : undefined}
      >
        {children}
      </div>
      <Footer ref={footerRef} className="fixed inset-x-0 bottom-0 z-0" />
    </>
  )
}
