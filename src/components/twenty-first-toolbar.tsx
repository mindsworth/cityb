import type { ToolbarConfig } from "@21st-extension/toolbar-react"
import { useEffect, useState } from "react"

export function TwentyFirstDevToolbar() {
  const [toolbar, setToolbar] = useState<{
    render: (props: {
      config?: ToolbarConfig
      enabled?: boolean
    }) => React.ReactNode
  } | null>(null)

  useEffect(() => {
    let mounted = true

    if (!import.meta.env.DEV) {
      return
    }

    void import("@21st-extension/toolbar-react").then((mod) => {
      if (mounted) {
        setToolbar({ render: mod.TwentyFirstToolbar })
      }
    })

    return () => {
      mounted = false
    }
  }, [])

  if (!import.meta.env.DEV || !toolbar) {
    return null
  }

  const Toolbar = toolbar.render

  return <Toolbar config={{ plugins: [] }} />
}
