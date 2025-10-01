import Image from "next/image"

export function AppShowcaseSection() {
  return (
    <section className="relative py-16 sm:py-24 lg:py-32 bg-black">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-14 lg:gap-16 items-center">
          {/* Left side - App screenshots mockup */}
          <div className="relative flex items-center justify-center min-h-[400px] sm:min-h-[500px] lg:min-h-[600px]">
            <div className="relative w-full max-w-xs sm:max-w-sm lg:max-w-md">
              <div
                className="relative w-52 sm:w-56 lg:w-64 aspect-[9/19] mx-auto"
                style={{ transform: "rotate(-5deg)" }}
              >
                <Image
                  src="/app-antifraude.avif"
                  alt="Tela Anti-fraude do EscudoPro"
                  fill
                  className="object-contain"
                  style={{ filter: "drop-shadow(0 20px 40px rgba(0, 0, 0, 0.5))" }}
                />
              </div>

              <div
                className="absolute bottom-0 right-0 w-52 sm:w-56 lg:w-64 aspect-[9/19]"
                style={{ transform: "rotate(5deg)" }}
              >
                <Image
                  src="/app-privacy-score.avif"
                  alt="Tela Privacy Score do EscudoPro"
                  fill
                  className="object-contain"
                  style={{ filter: "drop-shadow(0 25px 50px rgba(0, 0, 0, 0.6))" }}
                />
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="space-y-6 sm:space-y-8 flex flex-col justify-center">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.avif"
                alt="EscudoPro Logo"
                width={32}
                height={32}
                className="object-contain sm:w-10 sm:h-10"
              />
              <span className="text-xl sm:text-2xl font-bold text-[#d4a24a]">escudopro</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white text-balance leading-tight">
              Privacidade de verdade no seu Android.
            </h2>

            <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-gray-300 leading-relaxed">
              <p className="text-lg sm:text-xl text-white font-semibold">
                Inteligência que protege, leveza que surpreende.
              </p>

              <p>Na era digital, proteger seus dados é mais importante do que nunca.</p>

              <p>Aplicativos e sites coletam suas informações constantemente, muitas vezes sem que você perceba.</p>

              <p className="text-white font-semibold text-lg sm:text-xl">
                EscudoPro foi criado para resolver esse problema de forma simples, inteligente e sem invadir ainda mais
                sua privacidade.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
