import { RiMoonLine, RiSunLine } from "@remixicon/react"
import { useTheme } from "@/components/theme-provider"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === "dark"

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        buttonVariants({ variant: "outline", size: "icon-lg" }),
        "rounded-full border-border/70 transition duration-500 hover:border-accent/40 hover:text-accent"
      )}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <RiSunLine /> : <RiMoonLine />}
    </button>
  )
}
