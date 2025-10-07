import Image from "next/image"
import { Users } from "lucide-react"

export function TeamSection() {
  const team = [
    {
      name: "Alby Azevedo",
      role: "Investidor",
      image: "/alby-azevedo.jpeg",
    },
    {
      name: "Rafael Medeiros",
      role: "CEO",
      image: "/rafael-medeiros.jpeg",
    },
    {
      name: "Lucas Medeiros",
      role: "CMO",
      image: "/lucas-medeiros-headshot.jpeg",
    },
    {
      name: "Ana Trevisan",
      role: "CFO/COO",
      image: "/ana-trevisan.jpeg",
    },
    {
      name: "IA",
      role: "CTO",
      image: "/ai-robot.jpg",
    },
  ]

  return (
    <section id="equipe" className="relative py-20 sm:py-24 lg:py-32 bg-black">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 bg-[#4ade80]/10 backdrop-blur-sm px-4 py-2 rounded-full border border-[#4ade80]/30 mb-6">
            <Users className="h-5 w-5 text-[#4ade80]" />
            <span className="text-sm font-medium text-[#4ade80]">Nossa Equipe</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
            Conheça quem está por trás do EscudoPro
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Uma equipe dedicada a proteger sua privacidade e segurança digital
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {team.map((member, index) => (
            <div
              key={index}
              className="group relative bg-[#1A1A1A] rounded-2xl p-6 border border-gray-800 hover:border-[#4ade80]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#4ade80]/10"
            >
              {/* Image */}
              <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-xl bg-gray-900">
                <Image
                  src={member.image || "/placeholder.svg"}
                  alt={`Foto de ${member.name}, ${member.role} do EscudoPro`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Info */}
              <div className="text-center">
                <h3 className="text-lg font-semibold text-white mb-1">{member.name}</h3>
                <p className="text-sm text-[#4ade80]">{member.role}</p>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#4ade80]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
