import { Check } from 'lucide-react';

export default function Pricing() {

  const packages = [
    {
      name: 'Pachet Basic',
      price: '150',
      popular: false,
      features: [
        'Spălare exterioară completă',
        'Spumare activă profesională',
        'Uscare și protecție caroserie',
        'Degresare jante',
        'Luciu anvelope',
        'Aspirare interioară rapidă'
      ]
    },
    {
      name: 'Pachet Premium',
      price: '280',
      popular: true,
      features: [
        'Tot din pachetul Basic',
        'Curățare interioară completă',
        'Hidratare bord și plastice',
        'Dressing chedere și presuri',
        'Curățare geamuri interior/exterior',
        'Tratament piele premium',
        'Curățare praguri'
      ]
    },
    {
      name: 'Pachet Ultimate',
      price: '450',
      popular: false,
      features: [
        'Tot din pachetul Premium',
        'Injecție-extracție scaune',
        'Curățare profundă mochete',
        'Curățare compartiment motor',
        'Polish ușor caroserie',
        'Alimentare lichid parbriz',
        'Îndepărtare pete profesională',
        'Dezinfectare interior cu ozon'
      ]
    }
  ];

  return (
    <section id="pricing" className="relative py-24 bg-[#0b0b0b] overflow-hidden radial-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <p className="text-xs sm:text-sm uppercase tracking-widest text-[#C9A961] mb-6 font-semibold">PACHETE & PREȚURI</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
            Soluții Personalizate Pentru <span className="text-[#C9A961]">Fiecare Mașină</span>
          </h2>
          <p className="text-[#d1d1d1] text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
            Alege pachetul perfect pentru nevoile mașinii tale. Toate prețurile includ servicii mobile.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-10 transition-all duration-500 cursor-pointer shimmer ${
                pkg.popular
                  ? 'bg-gradient-to-b from-[#C9A961]/20 via-[#C9A961]/10 to-black/50 border-2 border-[#C9A961] transform md:scale-105 glow-gold-strong hover:scale-110 hover:-translate-y-3 hover:glow-gold-strong'
                  : 'bg-black/50 glass-card border border-[#C9A961]/30 hover:border-[#C9A961]/70 hover:transform hover:scale-105 hover:-translate-y-3 card-shadow hover:card-shadow-hover'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-[#C9A961] text-black px-6 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide glow-gold animate-pulse">
                    Cel Mai Popular
                  </span>
                </div>
              )}

              {pkg.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-[#C9A961]/10 via-transparent to-transparent rounded-2xl pointer-events-none" />
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-4">{pkg.name}</h3>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-5xl font-bold text-[#C9A961]">{pkg.price}</span>
                  <span className="text-gray-400 ml-2">Lei</span>
                </div>
                <p className="text-gray-500 text-sm">începând de la</p>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-gray-300">
                    <Check className="w-5 h-5 text-[#C9A961] mr-3 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="tel:0770434921"
                className={`block w-full text-center py-5 rounded-lg font-bold transition-all duration-300 relative overflow-hidden group shimmer ${
                  pkg.popular
                    ? 'bg-[#C9A961] text-black hover:bg-[#B89951] transform hover:scale-105 hover:-translate-y-1 glow-gold hover:glow-gold-strong'
                    : 'bg-zinc-900/50 text-[#C9A961] border border-[#C9A961]/40 hover:bg-[#C9A961] hover:text-black hover:glow-gold'
                }`}
              >
                <span className="relative z-10">Rezervă Acum</span>
              </a>
            </div>
          ))}
        </div>

        <div className="mt-32 text-center max-w-3xl mx-auto">
          <p className="text-[#d1d1d1] text-xl mb-10 leading-relaxed">
            Fiecare mașină este unică. Îți oferim un plan de îngrijire complet personalizat, adaptat nevoilor tale.
          </p>
          <a
            href="tel:0770434921"
            className="inline-block bg-[#C9A961] text-black px-12 py-6 rounded-lg font-bold text-lg hover:bg-[#B89951] transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 glow-gold hover:glow-gold-strong relative overflow-hidden group shimmer"
          >
            <span className="relative z-10">Contactează-ne</span>
          </a>
        </div>
      </div>
    </section>
  );
}
