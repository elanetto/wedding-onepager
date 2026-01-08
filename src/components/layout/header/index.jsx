function Header() {
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="w-full bg-almostblack text-white py-2">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        
        {/* Left: site title */}
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="text-sm text-lightgreen hover:text-white transition cursor-pointer"
        >
          Vårt Bryllup
        </button>

        {/* Right: nav */}
        <nav className="flex gap-6 text-sm">
          <button
            type="button"
            onClick={() => scrollToId("bilder")}
            className="text-lightgreen hover:text-white transition cursor-pointer"
          >
            Bilder
          </button>
          <button
            type="button"
            onClick={() => scrollToId("video")}
            className="text-lightgreen hover:text-white transition cursor-pointer"
          >
            Video
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
