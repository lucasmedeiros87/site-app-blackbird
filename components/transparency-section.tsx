import { Eye, Mic, MapPin, Camera, Shield } from "lucide-react"
import Image from "next/image"

export function TransparencySection() {
  return (
    <section className="relative bg-black overflow-hidden py-5">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - App screenshot */}
          <div className="relative order-2 lg:order-1">
            <div className="relative w-full max-w-md mx-auto">
              <div className="relative w-64 mx-auto -rotate-[7deg]">
                <Image
                  src="/app-transparency.avif"
                  alt="EscudoPro Transparency Screen"
                  width={256}
                  height={554}
                  className="rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
                  priority
                />
              </div>

              <div className="hidden lg:block">
                <svg className="absolute top-20 left-full w-32 h-24" style={{ zIndex: 1 }}>
                  <path
                    d="M 0 12 Q 40 12, 80 0"
                    stroke="#d4a24a"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                    fill="none"
                    opacity="0.4"
                  />
                  <circle cx="80" cy="0" r="3" fill="#d4a24a" opacity="0.6" />
                </svg>

                <svg className="absolute top-32 left-full w-32 h-24" style={{ zIndex: 1 }}>
                  <path
                    d="M 0 12 Q 40 20, 70 30"
                    stroke="#d4a24a"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                    fill="none"
                    opacity="0.4"
                  />
                  <circle cx="70" cy="30" r="3" fill="#d4a24a" opacity="0.6" />
                </svg>

                <svg className="absolute top-44 left-full w-32 h-24" style={{ zIndex: 1 }}>
                  <path
                    d="M 0 0 Q 40 10, 60 40"
                    stroke="#d4a24a"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                    fill="none"
                    opacity="0.4"
                  />
                  <circle cx="60" cy="40" r="3" fill="#d4a24a" opacity="0.6" />
                </svg>

                <svg className="absolute top-56 left-full w-32 h-32" style={{ zIndex: 1 }}>
                  <path
                    d="M 0 0 Q 40 20, 50 60"
                    stroke="#d4a24a"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                    fill="none"
                    opacity="0.4"
                  />
                  <circle cx="50" cy="60" r="3" fill="#d4a24a" opacity="0.6" />
                </svg>
              </div>

              <div className="absolute -top-10 -left-10 w-64 h-1 bg-gradient-to-r from-transparent via-[#d4a24a] to-transparent rotate-45" />
            </div>
          </div>

          {/* Right side - Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-semibold text-white text-balance leading-tight">
              Transparência sobre os aplicativos instalados
            </h2>

            <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
              <p className="text-xl text-white font-medium">
                Você sabe quais apps têm acesso à sua câmera? Ou quem pode gravar sua tela, ouvir seu microfone ou
                rastrear sua localização em tempo real?
              </p>

              <p className="text-white font-medium">EscudoPro escaneia seu dispositivo e revela, com total clareza:</p>

              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="flex items-center gap-3 p-4 bg-[#1A1A1A] rounded-2xl border border-gray-800 hover:border-[#d4a24a]/30 transition-colors">
                  <div className="bg-[#d4a24a]/10 p-2 rounded-lg">
                    <Camera className="h-5 w-5 text-[#d4a24a]" />
                  </div>
                  <span className="text-sm font-semibold text-white">Câmera</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-[#1A1A1A] rounded-2xl border border-gray-800 hover:border-[#d4a24a]/30 transition-colors">
                  <div className="bg-[#d4a24a]/10 p-2 rounded-lg">
                    <Mic className="h-5 w-5 text-[#d4a24a]" />
                  </div>
                  <span className="text-sm font-semibold text-white">Microfone</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-[#1A1A1A] rounded-2xl border border-gray-800 hover:border-[#d4a24a]/30 transition-colors">
                  <div className="bg-[#d4a24a]/10 p-2 rounded-lg">
                    <MapPin className="h-5 w-5 text-[#d4a24a]" />
                  </div>
                  <span className="text-sm font-semibold text-white">Localização</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-[#1A1A1A] rounded-2xl border border-gray-800 hover:border-[#d4a24a]/30 transition-colors">
                  <div className="bg-[#d4a24a]/10 p-2 rounded-lg">
                    <Eye className="h-5 w-5 text-[#d4a24a]" />
                  </div>
                  <span className="text-sm font-semibold text-white">Tela</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-[#d4a24a] font-bold text-xl bg-[#d4a24a]/10 p-4 rounded-lg border-l-4 border-[#d4a24a]">
                <Shield className="h-6 w-6 flex-shrink-0 mt-1" />
                <p>Tudo isso feito diretamente no seu aparelho, sem envio de dados para servidores externos.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
