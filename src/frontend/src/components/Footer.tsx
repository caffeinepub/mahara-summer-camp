const WaIcon = () => (
  <svg
    className="w-4 h-4"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    role="img"
  >
    <title>WhatsApp</title>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.555 4.122 1.524 5.855L.057 23.214a.75.75 0 00.923.923l5.36-1.467A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.659-.514-5.18-1.41l-.37-.218-3.83 1.048 1.048-3.83-.218-.37A9.944 9.944 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
);

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? window.location.hostname
      : "maharaschools.com";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-[#1a2e3e] text-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-3xl">🌟</span>
              <span className="text-2xl font-bold text-brand-yellow font-logo">
                Mahara Schools
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed font-body">
              Nurturing Young Minds Since Day One.
              <br />
              Where every child's potential is celebrated.
            </p>
            <a
              href="https://maharaschools.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white/60 hover:text-brand-yellow text-xs mt-3 transition-colors font-body"
            >
              🌐 maharaschools.com
            </a>
          </div>

          <div id="contact">
            <h3 className="text-lg font-bold text-white mb-4 font-heading">
              📍 Kondapur Branch
            </h3>
            <div className="space-y-2 text-sm">
              <a
                href="tel:+916281708102"
                className="flex items-center gap-2 text-white/70 hover:text-brand-yellow transition-colors font-body"
              >
                <span>📞</span>
                <span>+91 628170-8102</span>
              </a>
              <a
                href="mailto:hello.kp@maharaschools.com"
                className="flex items-center gap-2 text-white/70 hover:text-brand-yellow transition-colors font-body"
              >
                <span>📧</span>
                <span>hello.kp@maharaschools.com</span>
              </a>
              <p className="flex items-start gap-2 text-white/70 font-body">
                <span className="mt-0.5">🏠</span>
                <span>
                  Plot No 1539, Sy No: 78 to 93, Raja Rajeshwara Nagar,
                  Kondapur, Hyderabad, Telangana 500084
                </span>
              </p>
              <a
                href="https://maps.app.goo.gl/n3kgcNXSxBNvY6k19"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-brand-yellow hover:underline text-xs font-semibold font-subheading"
                data-ocid="footer.kondapur.link"
              >
                🗺️ Contact Us →
              </a>
              <div className="flex gap-2 pt-1">
                <a
                  href="tel:+916281708102"
                  className="inline-flex items-center gap-1 bg-brand-teal text-white text-xs font-bold rounded-full px-3 py-1.5 hover:opacity-90 transition-opacity font-subheading"
                  data-ocid="footer.call.kondapur.button"
                >
                  📞 Call Now
                </a>
                <a
                  href="https://wa.me/916281708102?text=Hi,%20I%20don't%20want%20my%20child's%20summer%20to%20go%20wasted.%20I%20want%20them%20to%20learn,%20explore%20and%20grow.%20Please%20share%20Mahara%20Summer%20Camp%20details"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 bg-[#25D366] text-white text-xs font-bold rounded-full px-3 py-1.5 hover:opacity-90 transition-opacity font-subheading"
                  data-ocid="footer.whatsapp.kondapur.button"
                >
                  <WaIcon /> WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4 font-heading">
              📍 Bachupally Branch
            </h3>
            <div className="space-y-2 text-sm">
              <a
                href="tel:+917488456789"
                className="flex items-center gap-2 text-white/70 hover:text-brand-yellow transition-colors font-body"
              >
                <span>📞</span>
                <span>+91 7488-456789</span>
              </a>
              <a
                href="mailto:hello.bp@maharaschools.com"
                className="flex items-center gap-2 text-white/70 hover:text-brand-yellow transition-colors font-body"
              >
                <span>📧</span>
                <span>hello.bp@maharaschools.com</span>
              </a>
              <p className="flex items-start gap-2 text-white/70 font-body">
                <span className="mt-0.5">🏠</span>
                <span>
                  Block Diamond Enclave, Plot no – 09, Bachupally (v),
                  Hyderabad, Telangana 500090
                </span>
              </p>
              <a
                href="https://maps.app.goo.gl/gbjcXrngHVYKBqzV6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-brand-yellow hover:underline text-xs font-semibold font-subheading"
                data-ocid="footer.bachupally.link"
              >
                🗺️ Contact Us →
              </a>
              <div className="flex gap-2 pt-1">
                <a
                  href="tel:+917488456789"
                  className="inline-flex items-center gap-1 bg-brand-purple text-gray-900 text-xs font-bold rounded-full px-3 py-1.5 hover:opacity-90 transition-opacity font-subheading"
                  data-ocid="footer.call.bachupally.button"
                >
                  📞 Call Now
                </a>
                <a
                  href="https://wa.me/917488456789?text=Hi,%20I%20am%20looking%20for%20a%20summer%20program%20that%20builds%20confidence,%20creativity%20and%20skills%20in%20my%20child.%20Please%20share%20details"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 bg-[#128C7E] text-white text-xs font-bold rounded-full px-3 py-1.5 hover:opacity-90 transition-opacity font-subheading"
                  data-ocid="footer.whatsapp.bachupally.button"
                >
                  <WaIcon /> WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4 font-heading">
              Quick Links
            </h3>
            <div className="space-y-2 text-sm">
              <a
                href="https://maharaschools.com/about-us/"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white/70 hover:text-brand-yellow transition-colors font-body"
              >
                About Mahara
              </a>
              <a
                href="https://maharaschools.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white/70 hover:text-brand-yellow transition-colors font-body"
              >
                Our Programs
              </a>
              <a
                href="https://maharaschools.com/enrol-now/"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white/70 hover:text-brand-yellow transition-colors font-body"
              >
                Enroll Now
              </a>
              <a
                href="#contact"
                className="block text-white/70 hover:text-brand-yellow transition-colors font-body"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm font-body">
            © {year} Mahara Schools. All rights reserved.
          </p>
          <p className="text-white/40 text-xs font-body">
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-yellow transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
