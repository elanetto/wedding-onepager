import cameraVector from "./../../assets/images/camera-vector.svg";

function ThankYouSection() {
  return (
    <section id="bilder" className="w-full  px-4 py-20 bg-white">
      <div className="mx-auto max-w-2xl text-center text-black">
        <h2 className="mb-6 text-5xl md:text-6xl font-corinthia">
          Takk for en herlig dag
        </h2>

        <p className="leading-relaxed">
          Vi hadde en fantastisk dag, omringet av herlige folk.
        </p>
        <p className="mb-6">
          Takk så mye for alle gode ønsker, smil, tårer og godt selskap!
        </p>

        <p className="mb-10">
          Gjester kan laste ned og se bildene fra bryllupet her:
        </p>

        <a
          href="https://u.pcloud.link/publink/show?code=kZz1QrVZuAAoGYTUvoJYByiJMssclSFwX0G7"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-3 rounded-xl bg-lightgreen px-10 py-4 text-lg font-semibold text-white transition hover:bg-mediumgreen focus:outline-none focus:ring-2 focus:ring-lightgreen/60"
        >
          Last ned bilder
          <img src={cameraVector} alt="" aria-hidden className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}

export default ThankYouSection;
