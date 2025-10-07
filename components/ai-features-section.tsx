import { Brain, Shield, AlertTriangle } from "lucide-react"

export function AIFeaturesSection() {
  return (
    <section id="ia" className="relative bg-black py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="relative">
          {/* First Block - Image Left, Text Right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center mb-12 sm:mb-16">
            {/* Left - Phone with shield effect */}
            <div className="relative flex items-center justify-center">
              <div
                className="relative w-48 sm:w-60 lg:w-72 aspect-[9/19] bg-gradient-to-br from-gray-900 to-black rounded-3xl shadow-2xl p-2 sm:p-3 border border-blue-500/30 drop-shadow-2xl"
                role="img"
                aria-label="Smartphone exibindo proteção por escudo com efeito de água representando segurança fluida"
              >
                <div className="w-full h-full bg-gradient-to-b from-blue-950 to-black rounded-2xl overflow-hidden relative">
                  {/* Water splash effect simulation */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      {/* Multiple splash layers */}
                      <div className="absolute w-32 sm:w-48 h-32 sm:h-48 rounded-full bg-blue-500/20 blur-2xl animate-pulse" />
                      <div
                        className="absolute w-28 sm:w-40 h-28 sm:h-40 rounded-full bg-cyan-500/30 blur-xl animate-pulse"
                        style={{ animationDelay: "0.5s" }}
                      />
                      <div
                        className="absolute w-24 sm:w-32 h-24 sm:h-32 rounded-full bg-blue-400/40 blur-lg animate-pulse"
                        style={{ animationDelay: "1s" }}
                      />

                      {/* Center shield */}
                      <div className="relative z-10 flex items-center justify-center">
                        <Shield
                          className="h-16 sm:h-24 w-16 sm:w-24 text-blue-400"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Floating water droplets */}
                  <div className="absolute top-10 right-10 w-3 sm:w-4 h-3 sm:h-4 bg-blue-400 rounded-full opacity-60 animate-float" />
                  <div
                    className="absolute top-32 left-8 w-2 sm:w-3 h-2 sm:h-3 bg-cyan-400 rounded-full opacity-60 animate-float"
                    style={{ animationDelay: "1s" }}
                  />
                  <div
                    className="absolute bottom-24 right-12 w-4 sm:w-5 h-4 sm:h-5 bg-blue-300 rounded-full opacity-60 animate-float"
                    style={{ animationDelay: "2s" }}
                  />
                </div>
              </div>
            </div>

            {/* Right - Text content */}
            <div className="space-y-4 sm:space-y-6 lg:space-y-8">
              <div className="inline-flex items-center gap-2 sm:gap-3 bg-[#4ade80]/10 px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-[#4ade80]/30">
                <Brain className="h-5 w-5 sm:h-6 sm:w-6 text-[#4ade80]" aria-hidden="true" />
                <span className="text-[#4ade80] font-semibold text-sm sm:text-base">Inteligência Artificial</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white text-balance leading-tight">
                Nosso sistema de inteligência artificial analisa padrões de comportamento, permissões perigosas e a
                reputação pública dos aplicativos para oferecer uma avaliação precisa dos riscos à sua privacidade.
              </h2>

              <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed">
                Mesmo que um aplicativo pareça confiável, o EscudoPro pode detectar sinais de abuso invisíveis ao
                usuário comum.
              </p>
            </div>
          </div>

          <div className="flex justify-center my-8 sm:my-10 lg:my-12">
            <div className="w-px h-16 sm:h-20 lg:h-24 border-l-2 border-dashed border-[#4ade80]/30 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#4ade80] rounded-full" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-[#4ade80] rounded-full" />
            </div>
          </div>

          {/* Second Block - Text Left, Image Right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center mt-12 sm:mt-16">
            {/* Left - Text content */}
            <div className="space-y-4 sm:space-y-6 lg:space-y-8 order-2 lg:order-1">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white text-balance leading-tight">
                A inteligência artificial é treinada com dados reais de abusos de privacidade.
              </h2>

              <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-gray-300 leading-relaxed">
                <p className="text-lg sm:text-xl text-white font-medium">
                  O sistema aprende continuamente com novos padrões de comportamento.
                </p>

                <blockquote className="border-l-4 border-[#4ade80] pl-4 sm:pl-6 py-2 bg-[#4ade80]/5 rounded-r-lg">
                  <p className="text-[#4ade80] font-bold text-xl sm:text-2xl">
                    Você recebe alertas claros e diretos, baseados em evidências, não em suposições.
                  </p>
                </blockquote>
              </div>
            </div>

            {/* Right - AI Analysis visualization */}
            <div className="relative flex items-center justify-center order-1 lg:order-2">
              <div
                className="relative w-60 sm:w-64 lg:w-72 aspect-[9/19] bg-gradient-to-br from-gray-900 to-black rounded-3xl shadow-2xl p-3 border border-blue-500/30 drop-shadow-2xl"
                role="img"
                aria-label="Demonstração da funcionalidade de Score de Risco com IA do EscudoPro mostrando análise de comportamento de aplicativos"
              >
                <div className="w-full h-full bg-gradient-to-b from-yellow-950 to-black rounded-2xl p-4 flex flex-col">
                  <div className="text-white text-sm mb-4 flex items-center justify-between">
                    <span>Análise de IA</span>
                    <Brain className="h-5 w-5 sm:h-6 sm:w-6 text-[#4ade80]" aria-hidden="true" />
                  </div>

                  <div className="flex-1 space-y-4">
                    {/* Analysis items */}
                    <div className="bg-green-900/30 rounded-lg p-3 border border-green-500/30">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full" />
                        <span className="text-green-400 text-xs font-semibold">Comportamento Normal</span>
                      </div>
                      <p className="text-white text-xs">4 permissões analisadas</p>
                    </div>

                    <div className="bg-yellow-900/30 rounded-lg p-3 border border-yellow-500/30">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
                        <span className="text-yellow-400 text-xs font-semibold">Atenção Necessária</span>
                      </div>
                      <p className="text-white text-xs">8 permissões detectadas</p>
                    </div>

                    <div className="bg-red-900/30 rounded-lg p-3 border border-red-500/30">
                      <div className="flex items-center gap-2 mb-1">
                        <AlertTriangle className="w-3 h-3 text-red-500" aria-hidden="true" />
                        <span className="text-red-400 text-xs font-semibold">Risco Alto</span>
                      </div>
                      <p className="text-white text-xs">16 permissões identificadas</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
