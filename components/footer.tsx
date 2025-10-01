"use client"

import { useState } from "react"
import { PrivacyPolicyModal } from "@/components/privacy-policy-modal"
import Image from "next/image"
import Link from "next/link"

export function Footer() {
  const [isPolicyOpen, setIsPolicyOpen] = useState(false)

  return (
    <>
      <footer className="bg-black border-t border-gray-800 py-12 sm:py-14 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 items-start">
            {/* Coluna da Esquerda - Logo e Copyright */}
            <div className="space-y-4 text-center md:text-left">
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 mx-auto md:mx-0">
                <Image
                  src="/logo.avif"
                  alt="EscudoPro - Logo do aplicativo de segurança para Android"
                  fill
                  className="object-contain"
                />
              </div>
              <p className="text-sm text-gray-400">Copyright © 2025 EscudoPro</p>
              <p className="text-xs text-gray-500">Todos os direitos reservados.</p>
            </div>

            {/* Coluna do Centro - Endereço da Empresa */}
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-white font-bold mb-4">Endereço</h3>
              <p className="text-sm text-gray-400">YOU.COM TELECOM LTDA</p>
              <p className="text-sm text-gray-400">CNPJ: 61.835.888/0001-77</p>
              <p className="text-sm text-gray-400">Avenida Eng. Luiz Carlos Berrini, 1748</p>
              <p className="text-sm text-gray-400">Cidade Monções - 04571-000</p>
              <p className="text-sm text-gray-400">São Paulo - SP, Brasil</p>
            </div>

            {/* Coluna da Direita - Links */}
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-white font-bold mb-4">Links Úteis</h3>
              <div className="flex flex-col gap-4">
                <button
                  onClick={() => setIsPolicyOpen(true)}
                  className="text-white hover:text-[#4ade80] transition-colors text-left font-medium py-2 px-4 md:px-0 rounded-lg hover:bg-gray-900 md:hover:bg-transparent"
                >
                  Política de Privacidade
                </button>
                <Link
                  href="/excluir-conta"
                  className="text-white hover:text-[#4ade80] transition-colors font-medium py-2 px-4 md:px-0 rounded-lg hover:bg-gray-900 md:hover:bg-transparent"
                >
                  Excluir Conta
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <PrivacyPolicyModal open={isPolicyOpen} onOpenChange={setIsPolicyOpen} />
    </>
  )
}
