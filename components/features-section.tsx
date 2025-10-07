import Image from "next/image"

export function FeaturesSection() {
  return (
    <section
      id="funcionalidades"
      className="relative bg-gradient-to-b from-[#d4a24a] to-[#b8883a] py-12 sm:py-16 lg:py-20"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-black text-center mb-10 sm:mb-12 lg:mb-16">
            Funcionalidades
          </h2>

          <div className="space-y-4 sm:space-y-6 max-w-2xl mx-auto">
            <div className="flex items-start gap-3 sm:gap-4 text-black">
              <div className="text-xl sm:text-2xl">•</div>
              <p className="text-base sm:text-lg leading-relaxed">
                <span className="font-semibold">Scanner de permissões:</span> veja e entenda o que cada app acessa no
                seu celular
              </p>
            </div>

            <div className="flex items-start gap-3 sm:gap-4 text-black">
              <div className="text-xl sm:text-2xl">•</div>
              <p className="text-base sm:text-lg leading-relaxed">
                <span className="font-semibold">Score de risco com IA:</span> receba uma avaliação inteligente e
                atualizada dos riscos
              </p>
            </div>

            <div className="flex items-start gap-3 sm:gap-4 text-black">
              <div className="text-xl sm:text-2xl">•</div>
              <p className="text-base sm:text-lg leading-relaxed">
                <span className="font-semibold">Proteção contra sites maliciosos:</span> bloqueio automático via VPN
                local
              </p>
            </div>

            <div className="flex items-start gap-3 sm:gap-4 text-black">
              <div className="text-xl sm:text-2xl">•</div>
              <p className="text-base sm:text-lg leading-relaxed">
                <span className="font-semibold">Privacidade local:</span> todos os dados processados diretamente no seu
                dispositivo
              </p>
            </div>
          </div>

          <div className="flex justify-center mt-12 sm:mt-14 lg:mt-16">
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48">
              <div className="absolute inset-0 bg-black/10 rounded-full blur-xl" />
              <div className="relative z-10 w-full h-full">
                <Image
                  src="/images/design-mode/2ca6cd_7527ae5cc42149d6a59ac160ecf12fed~mv2%20%281%29.avif"
                  alt="Logo EscudoPro"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
