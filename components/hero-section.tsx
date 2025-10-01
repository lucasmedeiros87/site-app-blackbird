"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-800">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212, 162, 74, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212, 162, 74, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-[#d4a24a]/5 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center min-h-[calc(100vh-80px)] pt-20 pb-12">
          {/* Left Column - Text Content */}
          <div className="space-y-6 lg:space-y-8 text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-3 bg-[#d4a24a]/10 backdrop-blur-sm px-4 py-2 rounded-full border border-[#d4a24a]/30">
              <div className="relative w-8 h-8">
                <Image
                  src="/logo.avif"
                  alt="EscudoPro - Ícone do aplicativo de segurança"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-base lg:text-lg font-semibold text-white">escudopro</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white leading-tight text-balance">
              Baixe o app e nunca mais se preocupe com <span className="text-[#d4a24a]">segurança</span>.
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 leading-relaxed max-w-xl">
              Experimente agora. Faça o download e proteja seu dispositivo.
            </p>

            <div className="pt-2">
              <Button
                size="lg"
                className="bg-[#d4a24a] hover:bg-[#e5b75f] text-black px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-bold rounded-xl transition-all hover:scale-105 hover:shadow-xl hover:shadow-[#d4a24a]/30 w-full sm:w-auto"
                asChild
              >
                <a
                  href="https://play.google.com/store"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3"
                >
                  <svg className="h-7 sm:h-8 w-7 sm:w-8" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs opacity-80">Disponível no</div>
                    <div className="font-bold">Google Play</div>
                  </div>
                </a>
              </Button>
            </div>
          </div>

          {/* Right Column - Device Mockups */}
          <div className="relative flex items-center justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative w-full max-w-[400px] lg:max-w-[500px] h-[400px] sm:h-[500px] lg:h-[600px]">
              <div
                className="absolute top-0 left-0 w-[200px] sm:w-[240px] lg:w-[280px] h-[130px] sm:h-[155px] lg:h-[180px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg border border-gray-700 shadow-2xl transform -rotate-6"
                role="img"
                aria-label="Mockup de laptop exibindo o aplicativo EscudoPro"
              >
                <div className="w-full h-full bg-black rounded-lg p-3 sm:p-4 flex items-center justify-center">
                  <div className="w-14 sm:w-16 lg:w-20 h-14 sm:h-16 lg:h-20 bg-[#d4a24a]/20 rounded-full flex items-center justify-center">
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#d4a24a]">P</div>
                  </div>
                </div>
              </div>

              <div
                className="absolute top-12 sm:top-16 lg:top-20 right-0 w-[180px] sm:w-[210px] lg:w-[240px] aspect-[9/19] bg-gradient-to-br from-gray-900 to-black rounded-[2rem] sm:rounded-[2.5rem] border-3 sm:border-4 border-gray-800 shadow-2xl overflow-hidden"
                role="img"
                aria-label="Aplicativo EscudoPro rodando em um smartphone Android, exibindo a tela de boas-vindas com botão de iniciar proteção"
              >
                <div className="w-full h-full bg-gradient-to-br from-gray-900 via-black to-gray-800 p-4 sm:p-6 flex flex-col items-center justify-center">
                  <div className="w-16 sm:w-20 lg:w-24 h-16 sm:h-20 lg:h-24 bg-[#d4a24a] rounded-full flex items-center justify-center mb-4 sm:mb-6 glow-gold-strong">
                    <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black">P</div>
                  </div>
                  <div className="w-full bg-[#d4a24a] text-black text-center py-2 sm:py-3 rounded-lg font-bold text-xs sm:text-sm">
                    Iniciar proteção
                  </div>
                </div>
              </div>

              <div
                className="absolute bottom-0 left-6 sm:left-10 w-[150px] sm:w-[180px] lg:w-[200px] h-[105px] sm:h-[125px] lg:h-[140px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg border border-gray-700 shadow-2xl transform rotate-3"
                role="img"
                aria-label="Mockup de tablet mostrando proteção em múltiplos dispositivos"
              >
                <div className="w-full h-full bg-black rounded-lg p-2 sm:p-3 flex items-center justify-center">
                  <div className="text-[10px] sm:text-xs text-gray-500 text-center">
                    Proteção em todos os dispositivos
                  </div>
                </div>
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[350px] lg:w-[400px] h-[300px] sm:h-[350px] lg:h-[400px] bg-[#d4a24a]/10 rounded-full blur-[100px] -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
