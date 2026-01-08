function Footer() {
  return (
    <footer className="w-full bg-darkgreen text-white py-12 mt-auto">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid gap-10 text-sm leading-relaxed md:grid-cols-3 text-center md:text-left">
          {/* Column 1 */}
          <div>
            <p>
              Vi giftet oss i{" "}
              <a
                href="https://www.kirken.no/boler"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:opacity-80"
              >
                Bøler Kirke
              </a>
              , 1 juli 2023 <br className="md:hidden" />
              og hadde en fantastisk fest med kjente{" "}
              <br className="md:hidden" />
              og kjære i{" "}
              <a
                href="https://ostmarkseteren.no/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:opacity-80"
              >
                Østmarkseteren
              </a>
              .
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <p className="mb-4">
              <span className="font-semibold">Bryllupsfotograf</span>:
              <br className="md:hidden" />{" "}
              <a
                href="https://wildmosses.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:opacity-80"
              >
                Wild Mosses
              </a>
            </p>

            <p>
              Vi dro på bryllupsreise til Japan <br className="md:hidden" />
              og fikk planlagt bryllupsreisen vår <br className="md:hidden" />
              gjennom{" "}
              <a
                href="https://www.japaneksperten.no/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:opacity-80"
              >
                Japaneksperten
              </a>
              .
            </p>
          </div>

          {/* Column 3 */}
          <div>
            <p>
              Nettsiden er laget av
              <br />
              <span className="font-semibold">Anette Therese Lindberg</span>
              <br />
               <a
                href="https://www.kodera.no/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:opacity-80"
              >Kodera.no</a>
              
            </p>
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-10 text-center text-xs opacity-70">
          © {new Date().getFullYear()} Vårt Bryllup
        </div>
      </div>
    </footer>
  );
}

export default Footer;
