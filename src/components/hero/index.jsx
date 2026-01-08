import weddingHeroImage from "../../assets/images/anette_og_didrik.jpeg";

function Hero() {
  return (
    <section className="relative h-screen w-full">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-right md:bg-center"

        style={{ backgroundImage: `url(${weddingHeroImage})` }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-black/0 md:bg-linear-to-r md:from-black/60 md:via-black/20 md:to-black/0" />


      {/* Text content */}
      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <div className="text-center text-white max-w-2xl">
          <h1 className="text-6xl md:text-7xl font-bold mb-4 font-corinthia">
            Vårt Bryllup
          </h1>
          <p className="text-2xl md:text-3xl font-bold font-corinthia -mt-3 md:-mt-2">
            Anette og Didrik
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
