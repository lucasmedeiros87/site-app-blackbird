"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

const navItems = [
  { name: "Início", href: "#inicio" },
  { name: "Funcionalidades", href: "#funcionalidades" },
  { name: "IA", href: "#ia" },
  { name: "Planos", href: "#planos" },
  { name: "Equipe", href: "#equipe" },
  { name: "Contato", href: "#contato" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileMenuOpen(false)

    const element = document.querySelector(href)
    if (element) {
      const headerOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-[#d4a24a]/20">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-12 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo à esquerda */}
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-6 h-6 sm:w-7 sm:h-7">
              <Image
                src="/logo.avif"
                alt="EscudoPro - Logo do aplicativo de segurança Android com escudo dourado"
                width={28}
                height={28}
                className="relative z-10"
              />
            </div>
            <span className="text-base sm:text-lg font-bold text-white">escudopro</span>
          </Link>

          {/* Menu Desktop - Centro */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="px-4 py-2 text-sm text-white hover:text-[#d4a24a] transition-colors rounded-lg hover:bg-white/5"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Direita - Política de Privacidade e Menu Mobile */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              className="hidden sm:flex text-white hover:bg-white/10 hover:text-[#d4a24a] transition-colors text-xs sm:text-sm px-2 sm:px-4"
              asChild
            >
              <Link href="/politica-de-privacidade">Política de Privacidade</Link>
            </Button>

            {/* Botão Menu Mobile */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-[#d4a24a] transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-[#d4a24a]/20 pt-4">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="px-4 py-3 text-sm text-white hover:text-[#d4a24a] hover:bg-white/5 transition-colors rounded-lg"
                >
                  {item.name}
                </a>
              ))}
              <Link
                href="/politica-de-privacidade"
                className="sm:hidden px-4 py-3 text-sm text-white hover:text-[#d4a24a] hover:bg-white/5 transition-colors rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Política de Privacidade
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
