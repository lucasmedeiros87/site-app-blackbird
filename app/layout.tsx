import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { Suspense } from "react"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "EscudoPro: Segurança e Privacidade Total para seu Android",
  description:
    "Proteja seu Android contra aplicativos perigosos, rastreadores e golpes. O EscudoPro usa inteligência artificial para garantir sua privacidade. Baixe agora e tenha segurança de verdade.",
  metadataBase: new URL("https://escudopro.com"),
  generator: "v0.app",
  openGraph: {
    title: "EscudoPro: Segurança e Privacidade Total para seu Android",
    description:
      "Proteja seu Android contra aplicativos perigosos, rastreadores e golpes. O EscudoPro usa inteligência artificial para garantir sua privacidade. Baixe agora e tenha segurança de verdade.",
    url: "https://escudopro.com",
    siteName: "EscudoPro",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Aplicativo EscudoPro em execução em um smartphone Android, exibindo a tela de boas-vindas com proteção ativada",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EscudoPro: Segurança e Privacidade Total para seu Android",
    description:
      "Proteja seu Android contra aplicativos perigosos, rastreadores e golpes. O EscudoPro usa inteligência artificial para garantir sua privacidade e segurança digital.",
    images: ["/og-image.jpg"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "EscudoPro",
              applicationCategory: "SecurityApplication",
              operatingSystem: "Android",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "BRL",
              },
              description:
                "Proteja seu Android contra aplicativos perigosos, rastreadores e golpes. O EscudoPro usa inteligência artificial para garantir sua privacidade e segurança digital.",
              author: {
                "@type": "Organization",
                name: "YOU.COM TELECOM LTDA",
              },
            }),
          }}
        />
      </head>
      <body className={`${poppins.variable} font-sans antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
