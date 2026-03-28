export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #7BA7DC 0%, #7ECFC0 40%, #C4AADB 75%, #F4AECF 100%)",
      }}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <span className="absolute text-7xl opacity-20 top-16 left-8 rotate-[-15deg] select-none">
          🏕️
        </span>
        <span className="absolute text-6xl opacity-20 top-24 right-16 rotate-[10deg] select-none">
          🌟
        </span>
        <span className="absolute text-7xl opacity-20 bottom-32 left-12 rotate-[5deg] select-none">
          🎨
        </span>
        <span className="absolute text-6xl opacity-20 bottom-20 right-8 rotate-[-8deg] select-none">
          🎵
        </span>
        <span className="absolute text-5xl opacity-15 top-1/2 left-4 select-none">
          ⚽
        </span>
        <span className="absolute text-5xl opacity-15 top-1/3 right-4 select-none">
          🦋
        </span>
        <span className="absolute text-5xl opacity-15 top-10 left-1/2 select-none">
          ☀️
        </span>
        <span className="absolute text-4xl opacity-15 bottom-10 left-1/3 select-none">
          🌈
        </span>
      </div>
      <div
        className="absolute inset-0"
        style={{ background: "rgba(20,40,60,0.30)" }}
      />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 pt-20 pb-16 text-center">
        {/* Welcome heading — bigger */}
        <div
          className="animate-fade-in-up mb-2"
          style={{ animationDelay: "0.1s", opacity: 0 }}
        >
          <p
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white/90 font-heading leading-snug"
            style={{ textShadow: "0 2px 12px rgba(0,0,0,0.3)" }}
          >
            Welcome to
          </p>
          <p
            className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading leading-snug"
            style={{
              color: "#D4F04A",
              textShadow: "0 2px 12px rgba(0,0,0,0.3)",
            }}
          >
            Mahara's Summer Camp 2026
          </p>
        </div>

        {/* Batch 1 highlight badge */}
        <div
          className="animate-fade-in-up mb-5"
          style={{ animationDelay: "0.15s", opacity: 0 }}
        >
          <span
            className="inline-flex items-center gap-2 font-bold px-6 py-2.5 rounded-full text-base shadow-xl font-subheading border-2"
            style={{
              background: "#FF6B35",
              color: "#fff",
              borderColor: "#fff",
              textShadow: "0 1px 4px rgba(0,0,0,0.25)",
              boxShadow:
                "0 0 0 4px rgba(255,107,53,0.35), 0 4px 20px rgba(0,0,0,0.25)",
            }}
          >
            📅 Batch 1 Starting April 1st — Enroll Now!
          </span>
        </div>

        {/* Main heading — slightly smaller */}
        <div
          className="animate-fade-in-up"
          style={{ animationDelay: "0.2s", opacity: 0 }}
        >
          <h1
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6 leading-tight font-heading"
            style={{ textShadow: "0 4px 20px rgba(0,0,0,0.35)" }}
          >
            This Summer… Don't Just Keep Your Child Busy.
            <span className="block text-brand-yellow mt-1">
              Transform Them.
            </span>
          </h1>
        </div>

        <div
          className="animate-fade-in-up"
          style={{ animationDelay: "0.3s", opacity: 0 }}
        >
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed font-body">
            From screen addiction to skill creation — give your child a summer
            filled with{" "}
            <strong className="text-brand-yellow">
              confidence, creativity & growth.
            </strong>
          </p>
        </div>

        <div
          className="animate-fade-in-up flex flex-wrap justify-center items-center gap-3 mb-6"
          style={{ animationDelay: "0.45s", opacity: 0 }}
        >
          <span className="inline-flex items-center gap-2 bg-brand-pink text-gray-900 font-bold px-5 py-2 rounded-full text-sm shadow-lg font-subheading">
            🔥 Limited Seats Available — Register Today!
          </span>
          <span
            className="inline-flex items-center gap-2 font-bold px-5 py-2 rounded-full text-sm shadow-lg font-subheading"
            style={{ background: "#D4F04A", color: "#1a2e00" }}
          >
            🎓 Admissions Open for 2026
          </span>
        </div>

        <div
          className="animate-fade-in-up flex flex-wrap justify-center items-center gap-3"
          style={{ animationDelay: "0.5s", opacity: 0 }}
        >
          <a
            href="https://wa.me/916281708102?text=Hi,%20I%20don't%20want%20my%20child's%20summer%20to%20go%20wasted.%20I%20want%20them%20to%20learn,%20explore%20and%20grow.%20Please%20share%20Mahara%20Summer%20Camp%20details"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-teal text-base px-8 py-4 shadow-xl"
            data-ocid="hero.enroll.kondapur.button"
          >
            🚀 Enroll – Kondapur
          </a>
          <a
            href="https://wa.me/917488456789?text=Hi,%20I%20am%20looking%20for%20a%20summer%20program%20that%20builds%20confidence,%20creativity%20and%20skills%20in%20my%20child.%20Please%20share%20details"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand-purple text-gray-900 font-bold text-base px-8 py-4 shadow-xl rounded-full transition-all hover:scale-105 font-subheading"
            data-ocid="hero.enroll.bachupally.button"
          >
            🚀 Enroll – Bachupally
          </a>
        </div>

        <div
          className="animate-fade-in-up mt-8"
          style={{ animationDelay: "0.7s", opacity: 0 }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <div
              className="rounded-2xl p-4 text-left"
              style={{
                background: "rgba(255,255,255,0.18)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            >
              <p className="text-white font-bold text-sm mb-3 font-heading">
                📍 Kondapur Branch
              </p>
              <div className="space-y-1.5">
                <a
                  href="tel:+916281708102"
                  className="flex items-center gap-2 text-white/90 hover:text-white text-xs transition-colors font-body"
                >
                  <span>📞</span>
                  <span>+91 628170-8102</span>
                </a>
                <a
                  href="mailto:hello.kp@maharaschools.com"
                  className="flex items-center gap-2 text-white/90 hover:text-white text-xs transition-colors font-body"
                >
                  <span>📧</span>
                  <span>hello.kp@maharaschools.com</span>
                </a>
                <p className="flex items-start gap-2 text-white/80 text-xs font-body">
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
                  className="inline-flex items-center gap-1 text-brand-yellow hover:underline text-xs font-semibold mt-1 font-subheading"
                  data-ocid="hero.kondapur.link"
                >
                  🗺️ Contact Us →
                </a>
              </div>
            </div>
            <div
              className="rounded-2xl p-4 text-left"
              style={{
                background: "rgba(255,255,255,0.18)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            >
              <p className="text-white font-bold text-sm mb-3 font-heading">
                📍 Bachupally Branch
              </p>
              <div className="space-y-1.5">
                <a
                  href="tel:+917488456789"
                  className="flex items-center gap-2 text-white/90 hover:text-white text-xs transition-colors font-body"
                >
                  <span>📞</span>
                  <span>+91 7488-456789</span>
                </a>
                <a
                  href="mailto:hello.bp@maharaschools.com"
                  className="flex items-center gap-2 text-white/90 hover:text-white text-xs transition-colors font-body"
                >
                  <span>📧</span>
                  <span>hello.bp@maharaschools.com</span>
                </a>
                <p className="flex items-start gap-2 text-white/80 text-xs font-body">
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
                  className="inline-flex items-center gap-1 text-brand-yellow hover:underline text-xs font-semibold mt-1 font-subheading"
                  data-ocid="hero.bachupally.link"
                >
                  🗺️ Contact Us →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 animate-bounce">
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
          role="img"
        >
          <title>Scroll down</title>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </section>
  );
}
