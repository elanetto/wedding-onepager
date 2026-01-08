function WeddingVideo() {
  return (
    <section id="video" className="w-full px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-6 text-center text-4xl font-bold text-white font-corinthia">
          Minner fra dagen
        </h2>

        {/* Responsive 16:9 wrapper */}
        <div className="relative w-full overflow-hidden rounded-2xl shadow-lg aspect-video">
          <iframe
            className="absolute inset-0 h-full w-full"
            src="https://www.youtube.com/embed/qYh5V2VPkAU"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

export default WeddingVideo;
