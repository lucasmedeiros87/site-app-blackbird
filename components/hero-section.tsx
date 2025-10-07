"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-800"
    >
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
          <div className="space-y-4 sm:space-y-6 lg:space-y-8 text-left order-2 lg:order-1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-semibold text-white leading-tight text-balance">
              Baixe o app e nunca mais se preocupe com <span className="text-[#d4a24a]">segurança</span>.
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-gray-400 leading-relaxed max-w-xl">
              Experimente agora. Faça o download e proteja seu dispositivo.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
              <div className="inline-flex items-center gap-2 bg-[#d4a24a]/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-[#d4a24a]/30">
                <div className="relative w-6 h-6 sm:w-8 sm:h-8">
                  <Image
                    src="/logo.avif"
                    alt="EscudoPro - Ícone do aplicativo de segurança"
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="text-sm sm:text-base lg:text-lg font-semibold text-white">escudopro</span>
              </div>

              <Button
                size="lg"
                className="bg-[#d4a24a] hover:bg-[#e5b75f] text-black px-5 sm:px-8 py-4 sm:py-6 text-sm sm:text-base font-bold rounded-xl transition-all hover:scale-105 hover:shadow-xl hover:shadow-[#d4a24a]/30 w-full sm:w-auto"
                asChild
              >
                <a
                  href="https://play.google.com/store"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 sm:gap-3"
                >
                  <svg className="h-6 sm:h-8 w-6 sm:w-8" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs opacity-80">Disponível no</div>
                    <div className="font-bold text-sm sm:text-base">Google Play</div>
                  </div>
                </a>
              </Button>
            </div>
          </div>

          {/* Right Column - Device Mockups */}
          <div className="relative flex items-center justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative w-full max-w-[280px] sm:max-w-[400px] lg:max-w-[500px] h-[300px] sm:h-[400px] lg:h-[600px]">
              <div
                className="absolute top-0 left-0 w-[140px] sm:w-[200px] lg:w-[280px] h-[90px] sm:h-[130px] lg:h-[180px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg border border-gray-700 shadow-2xl transform -rotate-6"
                role="img"
                aria-label="Mockup de laptop exibindo o aplicativo EscudoPro"
              >
                <div className="w-full h-full bg-black rounded-lg p-2 sm:p-3 lg:p-4 flex items-center justify-center">
                  <div className="relative w-10 sm:w-14 lg:w-20 h-10 sm:h-14 lg:h-20">
                    <Image src="/laptop-logo.avif" alt="Logo EscudoPro" fill className="object-contain" />
                  </div>
                </div>
              </div>

              <Image
                src="/images/design-mode/2ca6cd_411e7b2e2bc4478aa34512c6a264d72a~mv2.avif"
                alt="Interface do aplicativo EscudoPro"
                width={288}
                height={576}
                className="absolute top-8 sm:top-12 lg:top-20 right-0 w-[150px] sm:w-[216px] lg:w-[288px] h-auto object-contain shadow-2xl"
                priority
              />

              <div
                className="absolute bottom-0 left-4 sm:left-6 lg:left-10 w-[110px] sm:w-[150px] lg:w-[200px] h-[75px] sm:h-[105px] lg:h-[140px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg border border-gray-700 shadow-2xl transform rotate-3"
                role="img"
                aria-label="Mockup de tablet mostrando proteção em múltiplos dispositivos"
              >
                <div className="w-full h-full bg-black rounded-lg p-1.5 sm:p-2 lg:p-3 flex items-center justify-center">
                  <div className="text-[8px] sm:text-[10px] lg:text-xs text-gray-500 text-center">
                    Proteção em todos os dispositivos
                  </div>
                </div>
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] sm:w-[300px] lg:w-[400px] h-[200px] sm:h-[300px] lg:h-[400px] bg-[#d4a24a]/10 rounded-full blur-[100px] -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
