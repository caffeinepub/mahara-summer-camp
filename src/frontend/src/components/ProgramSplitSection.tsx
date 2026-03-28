const KONDAPUR_URL =
  "https://wa.me/916281708102?text=Hi,%20I%20don't%20want%20my%20child's%20summer%20to%20go%20wasted.%20I%20want%20them%20to%20learn,%20explore%20and%20grow.%20Please%20share%20Mahara%20Summer%20Camp%20details";
const BACHUPALLY_URL =
  "https://wa.me/917488456789?text=Hi,%20I%20am%20looking%20for%20a%20summer%20program%20that%20builds%20confidence,%20creativity%20and%20skills%20in%20my%20child.%20Please%20share%20details";

export default function ProgramSplitSection() {
  return (
    <section className="py-20 bg-brand-purple" id="programs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-heading">
            Choose Your Child’s Adventure 🎒
          </h2>
          <p className="text-gray-700 text-lg font-body">
            Two age-specific programs, one extraordinary summer.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div
            className="rounded-3xl p-8 shadow-xl"
            style={{
              background: "linear-gradient(135deg, #F4AECF 0%, #e891ba 100%)",
            }}
          >
            <div className="text-5xl mb-4">👶🌸</div>
            <h3 className="text-2xl font-bold mb-2 text-gray-900 font-heading">
              Little Champs
            </h3>
            <p className="text-gray-700 mb-6 font-semibold font-subheading">
              Ages 2–5 Years
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "🎨 Sensory Play",
                "📖 Storytelling & Imagination",
                "💬 Basic Communication",
                "🎉 Fun Group Activities",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 bg-white/40 rounded-xl px-4 py-3 font-medium text-gray-900 font-body"
                >
                  <span>✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={KONDAPUR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center bg-brand-lime text-gray-900 font-bold rounded-full py-3 px-4 hover:bg-brand-lime-dark transition-colors shadow-md text-sm font-subheading"
                data-ocid="programs.little.champs.kondapur.button"
              >
                Enroll – Kondapur →
              </a>
              <a
                href={BACHUPALLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center bg-white text-gray-900 font-bold rounded-full py-3 px-4 hover:bg-gray-50 transition-colors shadow-md text-sm font-subheading"
                data-ocid="programs.little.champs.bachupally.button"
              >
                Enroll – Bachupally →
              </a>
            </div>
          </div>
          <div
            className="rounded-3xl p-8 shadow-xl"
            style={{
              background: "linear-gradient(135deg, #7ECFC0 0%, #7BA7DC 100%)",
            }}
          >
            <div className="text-5xl mb-4">🚀⭐</div>
            <h3 className="text-2xl font-bold mb-2 text-white font-heading">
              Super Kids
            </h3>
            <p className="text-white/90 mb-6 font-semibold font-subheading">
              Ages 5–10+ Years
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "🎤 Public Speaking",
                "💡 Creative Thinking",
                "🔬 STEM Basics",
                "🏆 Leadership Skills",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 bg-white/20 rounded-xl px-4 py-3 font-medium text-white font-body"
                >
                  <span className="text-white">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={KONDAPUR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center bg-brand-lime text-gray-900 font-bold rounded-full py-3 px-4 hover:bg-brand-lime-dark transition-colors shadow-md text-sm font-subheading"
                data-ocid="programs.super.kids.kondapur.button"
              >
                Enroll – Kondapur →
              </a>
              <a
                href={BACHUPALLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center bg-white text-gray-900 font-bold rounded-full py-3 px-4 hover:bg-gray-50 transition-colors shadow-md text-sm font-subheading"
                data-ocid="programs.super.kids.bachupally.button"
              >
                Enroll – Bachupally →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
