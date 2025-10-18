export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black z-10" />

      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/3354648/pexels-photo-3354648.jpeg?auto=compress&cs=tinysrgb&w=1920")',
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <p className="text-xs sm:text-sm uppercase tracking-widest text-[#C9A961] mb-6 font-semibold">Premium Mobile Detailing</p>
        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white mb-10 leading-tight">
          Bring Back Your Car's
          <span className="block text-[#C9A961] mt-4 text-glow">Showroom Shine</span>
        </h1>

        <p className="text-xl sm:text-2xl text-[#d1d1d1] mb-16 max-w-3xl mx-auto leading-relaxed">
          Professional Mobile Car Detailing in București — quality, precision, and protection in every detail.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a
            href="tel:0770434921"
            className="bg-[#C9A961] text-black px-12 py-5 rounded-sm text-lg font-bold hover:bg-[#B89951] transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 glow-gold hover:glow-gold-strong w-full sm:w-auto text-center relative overflow-hidden group shimmer"
          >
            <span className="relative z-10">Book Now</span>
          </a>
          <button
            onClick={() => scrollToSection('services')}
            className="border-2 border-[#C9A961] text-[#C9A961] px-12 py-5 rounded-sm text-lg font-bold hover:bg-[#C9A961] hover:text-black transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 w-full sm:w-auto relative overflow-hidden group hover:glow-gold"
          >
            <span className="relative z-10">View Services</span>
            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#C9A961] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
          </button>
        </div>
      </div>
    </section>
  );
}
