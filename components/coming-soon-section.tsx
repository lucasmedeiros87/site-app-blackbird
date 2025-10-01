import { Activity, Eye, TrendingUp, Plane } from "lucide-react"

export function ComingSoonSection() {
  return (
    <section className="relative bg-black py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-semibold text-white text-center mb-16">Em breve no EscudoPro</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1 - Monitoramento em tempo real */}
            <div className="group relative bg-[#1A1A1A] p-8 rounded-2xl border border-gray-800 hover:border-[#4ade80] transition-all hover:shadow-[0_0_30px_rgba(74,222,128,0.3)] opacity-70 hover:opacity-100">
              <div className="absolute top-4 right-4 bg-[#166534] text-white text-xs font-bold px-3 py-1 rounded-full">
                Em Breve
              </div>
              <div className="flex-shrink-0 w-16 h-16 bg-[#4ade80]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#4ade80]/20 transition-all">
                <Activity className="w-8 h-8 text-[#4ade80]" strokeWidth={2} />
              </div>
              <h3 className="text-white font-medium text-2xl mb-3">Monitoramento em tempo real</h3>
              <p className="text-gray-400 text-lg">Monitoramento em tempo real de atividades suspeitas</p>
            </div>

            {/* Card 2 - Detecção de sobreposição */}
            <div className="group relative bg-[#1A1A1A] p-8 rounded-2xl border border-gray-800 hover:border-[#3b82f6] transition-all hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] opacity-70 hover:opacity-100">
              <div className="absolute top-4 right-4 bg-[#166534] text-white text-xs font-bold px-3 py-1 rounded-full">
                Em Breve
              </div>
              <div className="flex-shrink-0 w-16 h-16 bg-[#3b82f6]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#3b82f6]/20 transition-all">
                <Eye className="w-8 h-8 text-[#3b82f6]" strokeWidth={2} />
              </div>
              <h3 className="text-white font-medium text-2xl mb-3">Detecção de sobreposição de tela</h3>
              <p className="text-gray-400 text-lg">Detecção de sobreposição de tela (phishing invisível)</p>
            </div>

            {/* Card 3 - Score dinâmico */}
            <div className="group relative bg-[#1A1A1A] p-8 rounded-2xl border border-gray-800 hover:border-[#4ade80] transition-all hover:shadow-[0_0_30px_rgba(74,222,128,0.3)] opacity-70 hover:opacity-100">
              <div className="absolute top-4 right-4 bg-[#166534] text-white text-xs font-bold px-3 py-1 rounded-full">
                Em Breve
              </div>
              <div className="flex-shrink-0 w-16 h-16 bg-[#4ade80]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#4ade80]/20 transition-all">
                <TrendingUp className="w-8 h-8 text-[#4ade80]" strokeWidth={2} />
              </div>
              <h3 className="text-white font-medium text-2xl mb-3">Score de privacidade dinâmico</h3>
              <p className="text-gray-400 text-lg">Score de privacidade dinâmico com histórico e recomendações</p>
            </div>

            {/* Card 4 - Modo viagem */}
            <div className="group relative bg-[#1A1A1A] p-8 rounded-2xl border border-gray-800 hover:border-[#3b82f6] transition-all hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] opacity-70 hover:opacity-100">
              <div className="absolute top-4 right-4 bg-[#166534] text-white text-xs font-bold px-3 py-1 rounded-full">
                Em Breve
              </div>
              <div className="flex-shrink-0 w-16 h-16 bg-[#3b82f6]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#3b82f6]/20 transition-all">
                <Plane className="w-8 h-8 text-[#3b82f6]" strokeWidth={2} />
              </div>
              <h3 className="text-white font-medium text-2xl mb-3">Modo viagem</h3>
              <p className="text-gray-400 text-lg">Modo viagem: proteção intensificada ao usar redes públicas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
