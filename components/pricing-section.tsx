import { Check, Minus } from "lucide-react"

const plans = [
  {
    name: "Fundador / Plano",
    price: "Free",
    priceValue: "(0)",
    features: [
      { name: "Checador de permissões", included: true },
      { name: "Bloqueio de ligações spam", included: true },
      { name: "App-Lock / Geofence / SMS Guard", included: false },
    ],
  },
  {
    name: "Lite",
    price: "Lite",
    priceValue: "(14,90)",
    features: [
      { name: "Checador de permissões", included: true },
      { name: "Bloqueio de ligações spam", included: true },
      { name: "App-Lock / Geofence / SMS Guard", included: true },
    ],
  },
  {
    name: "Pro",
    price: "Pro",
    priceValue: "(34,90)",
    popular: true,
    features: [
      { name: "Checador de permissões", included: true },
      { name: "Bloqueio de ligações spam", included: true },
      { name: "App-Lock / Geofence / SMS Guard", included: true },
    ],
  },
  {
    name: "Ultra",
    price: "Ultra",
    priceValue: "(74,90)",
    features: [
      { name: "Checador de permissões", included: true },
      { name: "Bloqueio de ligações spam", included: true },
      { name: "App-Lock / Geofence / SMS Guard", included: true },
    ],
  },
]

export function PricingSection() {
  return (
    <section id="planos" className="relative bg-black py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">Planos</h2>
          <p className="text-lg sm:text-xl text-gray-400">A primeira versão do EscudoPro é totalmente gratuita.</p>
        </div>

        {/* Mobile View - Cards empilhados */}
        <div className="lg:hidden space-y-6 max-w-md mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-[#1A1A1A] rounded-xl p-6 ${
                plan.popular ? "border-2 border-[#d4a24a] relative" : "border border-gray-800"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#d4a24a] text-black px-4 py-1 rounded-full text-xs font-bold">
                  Mais Popular
                </div>
              )}

              <div className="text-center mb-6">
                <div className="text-white font-bold text-2xl mb-1">{plan.price}</div>
                <div className="text-gray-400 text-lg">{plan.priceValue}</div>
              </div>

              <div className="space-y-4">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-white text-sm">{feature.name}</span>
                    {feature.included ? (
                      <Check className="h-5 w-5 text-[#d4a24a] flex-shrink-0" />
                    ) : (
                      <Minus className="h-5 w-5 text-red-500 flex-shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop View - Tabela original */}
        <div className="hidden lg:block max-w-4xl mx-auto">
          {/* Table Header */}
          <div className="grid grid-cols-5 gap-4 mb-4">
            <div className="col-span-1"></div>
            {plans.map((plan) => (
              <div key={plan.name} className="text-center">
                <div className="text-white font-semibold text-lg">{plan.price}</div>
                <div className="text-gray-400 text-sm">{plan.priceValue}</div>
              </div>
            ))}
          </div>

          {/* Table Rows */}
          {plans[0].features.map((feature, idx) => (
            <div key={idx} className="grid grid-cols-5 gap-4 bg-[#1A1A1A] p-4 rounded-lg items-center">
              <div className="col-span-1 text-white text-sm">{feature.name}</div>
              {plans.map((plan) => (
                <div key={plan.name} className="flex justify-center">
                  {plan.features[idx].included ? (
                    <Check className="h-5 w-5 text-[#d4a24a]" />
                  ) : (
                    <Minus className="h-5 w-5 text-red-500" />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
