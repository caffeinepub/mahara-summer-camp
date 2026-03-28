import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md"
          : "bg-white/95 backdrop-blur-sm shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="/" className="flex items-center gap-2" data-ocid="nav.link">
            <span className="text-2xl">🌟</span>
            <span className="text-xl font-bold text-brand-teal font-logo">
              Mahara Schools
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#about"
              className="text-[#444] hover:text-brand-teal font-semibold transition-colors font-subheading"
              data-ocid="nav.about.link"
            >
              About
            </a>
            <a
              href="#programs"
              className="text-[#444] hover:text-brand-teal font-semibold transition-colors font-subheading"
              data-ocid="nav.programs.link"
            >
              Programs
            </a>
            <a
              href="#contact"
              className="text-[#444] hover:text-brand-teal font-semibold transition-colors font-subheading"
              data-ocid="nav.contact.link"
            >
              Contact
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <a
              href="https://wa.me/916281708102?text=Hi,%20I%20don't%20want%20my%20child's%20summer%20to%20go%20wasted.%20I%20want%20them%20to%20learn,%20explore%20and%20grow.%20Please%20share%20Mahara%20Summer%20Camp%20details"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-teal text-xs py-2 px-4"
              data-ocid="nav.enroll.kondapur.button"
            >
              🚀 Kondapur
            </a>
            <a
              href="https://wa.me/917488456789?text=Hi,%20I%20am%20looking%20for%20a%20summer%20program%20that%20builds%20confidence,%20creativity%20and%20skills%20in%20my%20child.%20Please%20share%20details"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs py-2 px-4 font-bold rounded-full transition-all hover:scale-105 font-subheading bg-brand-purple text-gray-900"
              data-ocid="nav.enroll.bachupally.button"
            >
              🚀 Bachupally
            </a>
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-brand-teal"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  window.location.href = "#about";
                }}
                className="text-left text-[#444] hover:text-brand-teal font-semibold font-subheading py-2"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  window.location.href = "#programs";
                }}
                className="text-left text-[#444] hover:text-brand-teal font-semibold font-subheading py-2"
              >
                Programs
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  window.location.href = "#contact";
                }}
                className="text-left text-[#444] hover:text-brand-teal font-semibold font-subheading py-2"
              >
                Contact
              </button>
              <div className="flex gap-2 pt-1">
                <a
                  href="https://wa.me/916281708102?text=Hi,%20I%20don't%20want%20my%20child's%20summer%20to%20go%20wasted.%20I%20want%20them%20to%20learn,%20explore%20and%20grow.%20Please%20share%20Mahara%20Summer%20Camp%20details"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-teal text-center text-sm flex-1"
                  data-ocid="nav.mobile.kondapur.button"
                >
                  🚀 Kondapur
                </a>
                <a
                  href="https://wa.me/917488456789?text=Hi,%20I%20am%20looking%20for%20a%20summer%20program%20that%20builds%20confidence,%20creativity%20and%20skills%20in%20my%20child.%20Please%20share%20details"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-sm flex-1 font-bold rounded-full py-2 px-4 font-subheading bg-brand-purple text-gray-900"
                  data-ocid="nav.mobile.bachupally.button"
                >
                  🚀 Bachupally
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
