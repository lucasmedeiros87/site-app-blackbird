"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { PrivacyPolicyModal } from "@/components/privacy-policy-modal"
import Image from "next/image"

export function Header() {
  const [isPolicyOpen, setIsPolicyOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-[#d4a24a]/20">
        <nav className="container mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
          {/* Logo à esquerda */}
          <div className="flex items-center gap-2">
            <div className="relative w-7 h-7">
              <Image
                src="/logo.avif"
                alt="EscudoPro - Logo do aplicativo de segurança Android com escudo dourado"
                width={28}
                height={28}
                className="relative z-10"
              />
            </div>
            <span className="text-lg font-bold text-white">escudopro</span>
          </div>

          {/* Política de Privacidade à direita */}
          <Button
            variant="ghost"
            className="text-white hover:bg-white/10 hover:text-[#d4a24a] transition-colors text-sm"
            onClick={() => setIsPolicyOpen(true)}
          >
            Política de Privacidade
          </Button>
        </nav>
      </header>

      <PrivacyPolicyModal open={isPolicyOpen} onOpenChange={setIsPolicyOpen} />
    </>
  )
}
