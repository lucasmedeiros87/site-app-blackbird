//```tsx file="components/contact-section.tsx"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />

      {/* Glow accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#d4a24a]/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Título principal */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Pronto para ter total controle da sua <span className="text-[#d4a24a]">privacidade</span>?
          </h2>

          {/* Subtítulo */}
          <p className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">
            Baixe o EscudoPro agora e junte-se a milhares de usuários que navegam com segurança.
          </p>

          {/* Botão Google Play */}
          <div className="pt-4">
            <Button
              size="lg"
              className="bg-[#d4a24a] hover:bg-[#c49340] text-black px-10 py-7 text-lg font-bold rounded-xl transition-all hover:scale-105 hover:shadow-2xl hover:shadow-[#d4a24a]/30"
              asChild
            >
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4"
              >
                <svg className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                </svg>
                <div className="text-left">
                  <div className="text-sm opacity-80">Disponível no</div>
                  <div className="font-bold text-xl">Google Play</div>
                </div>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
