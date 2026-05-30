import { RiMenu3Line, RiPhoneLine } from "@remixicon/react"
import { Link } from "@tanstack/react-router"
import { navItems } from "@/components/layout/nav-items"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from "@/components/ui/sheet"
import { clinic } from "@/content/cityb"
import { cn } from "@/lib/utils"

const mobileLinkClassName =
  "rounded-xl px-4 py-3 text-sm font-semibold tracking-[0.16em] text-muted-foreground uppercase transition duration-500 hover:bg-secondary/70 hover:text-foreground"

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            size="icon-lg"
            className="rounded-full lg:hidden"
            aria-label="Open navigation"
          />
        }
      >
        <RiMenu3Line />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-[min(100%,20rem)] border-border/70 bg-background/95 p-0 backdrop-blur-xl"
      >
        <SheetHeader className="border-b border-border/45 px-6 py-5">
          <SheetTitle className="text-lg tracking-[0.04em]">Menu</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 p-4">
          {navItems.map((item) => (
            <SheetClose
              key={item.to}
              render={
                <Link
                  to={item.to}
                  className={mobileLinkClassName}
                  activeOptions={{ exact: true }}
                  activeProps={{
                    className:
                      "bg-secondary/80 text-foreground ring-1 ring-accent/25"
                  }}
                />
              }
            >
              {item.label}
            </SheetClose>
          ))}
        </nav>
        <SheetFooter className="border-t border-border/45 p-4">
          <SheetClose
            render={
              <a
                href={clinic.phoneHref}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full rounded-full border-border/70 tracking-[0.16em] uppercase"
                )}
              >
                <RiPhoneLine data-icon="inline-start" />
                Call Us
              </a>
            }
          />
          <SheetClose
            render={
              <Link
                to="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "w-full rounded-full tracking-[0.16em] uppercase shadow-[0_10px_30px_rgba(28,22,16,0.12)]"
                )}
              >
                Book Appointment
              </Link>
            }
          />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
