export default function UrgencySection() {
  const points = [
    { emoji: "⏰", text: "Limited slots — only 30 kids per batch" },
    { emoji: "👥", text: "Small batch sizes for personal attention" },
    { emoji: "🌟", text: "Every child gets personalized mentoring" },
  ];

  return (
    <section className="py-20 bg-brand-blue text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading">
          🔥 Seats Are Filling Fast!
        </h2>
        <p className="text-white/90 text-lg mb-10 font-body">
          Don’t miss this transformation journey — be part of the summer your
          child will always remember.
        </p>
        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          {points.map((p) => (
            <div
              key={p.text}
              className="bg-white/15 rounded-2xl p-6 backdrop-blur-sm"
            >
              <div className="text-4xl mb-3">{p.emoji}</div>
              <p className="font-semibold text-white font-subheading">
                {p.text}
              </p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://wa.me/916281708102?text=Hi,%20I%20don't%20want%20my%20child's%20summer%20to%20go%20wasted.%20I%20want%20them%20to%20learn,%20explore%20and%20grow.%20Please%20share%20Mahara%20Summer%20Camp%20details"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-green text-lg px-10 py-4"
            data-ocid="urgency.enroll.kondapur.button"
          >
            🚀 Enroll – Kondapur
          </a>
          <a
            href="https://wa.me/917488456789?text=Hi,%20I%20am%20looking%20for%20a%20summer%20program%20that%20builds%20confidence,%20creativity%20and%20skills%20in%20my%20child.%20Please%20share%20details"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand-purple text-gray-900 font-bold text-lg rounded-full px-10 py-4 shadow-xl hover:scale-105 transition-transform font-subheading"
            data-ocid="urgency.enroll.bachupally.button"
          >
            🚀 Enroll – Bachupally
          </a>
        </div>
      </div>
    </section>
  );
}
