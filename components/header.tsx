"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-[#d4a24a]/20">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-12 py-3 sm:py-4 flex items-center justify-between">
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

        <Button
          variant="ghost"
          className="text-white hover:bg-white/10 hover:text-[#d4a24a] transition-colors text-xs sm:text-sm px-2 sm:px-4"
          asChild
        >
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>
        </Button>
      </nav>
    </header>
  )
}
