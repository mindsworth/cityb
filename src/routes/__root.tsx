import { TanStackDevtools } from "@tanstack/react-devtools"
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts
} from "@tanstack/react-router"
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools"
import { FooterReveal } from "@/components/layout/footer-reveal"
import { Header } from "@/components/layout/header"
import { NotFoundPage } from "@/components/not-found"
import { ThemeProvider } from "@/components/theme-provider"
import { themeInitScript } from "@/lib/theme"

import appCss from "../styles.css?url"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8"
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1"
      },
      {
        title: "CityB Aesthetic Clinic | Port Harcourt Beauty & Wellness"
      },
      {
        name: "description",
        content:
          "CityB Aesthetic Clinic is a premium beauty and wellness destination in Port Harcourt for medical-grade aesthetics, skincare and personalised transformation journeys."
      }
    ],
    links: [
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com"
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous"
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Manrope:wght@400;500;600;700&display=swap"
      },
      {
        rel: "stylesheet",
        href: appCss
      }
    ]
  }),
  component: RootLayout,
  notFoundComponent: NotFoundPage,
  shellComponent: RootDocument
})

function RootLayout() {
  return (
    <ThemeProvider>
      <Header />
      <FooterReveal>
        <main>
          <Outlet />
        </main>
      </FooterReveal>
    </ThemeProvider>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        {/** biome-ignore lint/security/noDangerouslySetInnerHtml: "This is a valid use of dangerouslySetInnerHTML" */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        {children}
        <TanStackDevtools
          config={{
            position: "bottom-right"
          }}
          plugins={[
            {
              name: "Tanstack Router",
              render: <TanStackRouterDevtoolsPanel />
            }
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
