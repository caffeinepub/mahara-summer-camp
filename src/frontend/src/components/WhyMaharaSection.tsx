const reasons = [
  {
    emoji: "👩‍🏫",
    title: "Caring Educators",
    desc: "Qualified, passionate teachers who genuinely love working with children.",
  },
  {
    emoji: "🛡️",
    title: "Safe Campus",
    desc: "Secure, supervised environment where every child feels protected.",
  },
  {
    emoji: "📐",
    title: "Structured Learning + Fun",
    desc: "The perfect balance — rigorous enough to grow, playful enough to love.",
  },
  {
    emoji: "📍",
    title: "Convenient Location",
    desc: "Easy access for families across the city with flexible drop-off times.",
  },
  {
    emoji: "🎂",
    title: "Age-specific Programs",
    desc: "Tailored curriculum for 2–5 and 5–10+ year olds for maximum impact.",
  },
];

export default function WhyMaharaSection() {
  return (
    <section className="py-20 bg-brand-teal">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 font-heading">
              Why Parents Trust Mahara Schools 🏫
            </h2>
            <div className="space-y-5">
              {reasons.map((r) => (
                <div key={r.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/30 flex items-center justify-center text-2xl flex-shrink-0">
                    {r.emoji}
                  </div>
                  <div>
                    <h3
                      className="font-bold text-white mb-1 font-heading"
                      style={{ fontSize: "1.1rem" }}
                    >
                      ✅ {r.title}
                    </h3>
                    <p className="text-white/85 text-sm font-body">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            className="rounded-3xl overflow-hidden h-80 md:h-96 flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, #7BA7DC 0%, #C4AADB 50%, #F4AECF 100%)",
              boxShadow: "0 8px 40px rgba(0,0,0,0.15)",
            }}
          >
            <div className="text-center p-8">
              <div className="text-7xl mb-4">🏫</div>
              <div className="text-5xl mb-2">👩‍🏫</div>
              <p
                className="text-white font-bold text-xl mt-4 font-heading"
                style={{ textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}
              >
                A place kids love to come back to!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
