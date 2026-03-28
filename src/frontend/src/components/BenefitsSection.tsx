const benefits = [
  {
    emoji: "💪",
    title: "Confidence Boost",
    desc: "Watch your child stand taller and speak up",
  },
  {
    emoji: "🗣️",
    title: "Better Communication",
    desc: "Express ideas clearly and listen actively",
  },
  {
    emoji: "📵",
    title: "Less Screen Time",
    desc: "Replace scrolling with real-world engagement",
  },
  {
    emoji: "🎯",
    title: "Improved Focus",
    desc: "Structured activities train attention spans",
  },
  {
    emoji: "👫",
    title: "Social Skills",
    desc: "Make friends, work in teams, handle conflict",
  },
  {
    emoji: "😊",
    title: "Happy Routine",
    desc: "A purposeful, energizing daily structure",
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-20 bg-brand-pink">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-heading">
            What Your Child Gains in Just One Summer 🌟
          </h2>
          <p className="text-gray-700 text-lg font-body">
            Measurable growth across social, emotional & intellectual
            dimensions.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {benefits.map((b) => (
                <div
                  key={b.title}
                  className="bg-white rounded-2xl p-6 flex items-start gap-4 shadow-card hover:shadow-md transition-shadow"
                >
                  <span className="text-4xl leading-none mt-1">{b.emoji}</span>
                  <div>
                    <h3 className="text-lg font-bold text-[#1A1A1A] mb-1 font-heading">
                      {b.title}
                    </h3>
                    <p className="text-[#666] text-sm font-body">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-3xl p-8 text-center shadow-md bg-white/60 backdrop-blur-sm">
              <div className="text-5xl mb-4">💛</div>
              <blockquote className="text-xl md:text-2xl font-bold italic text-[#1A1A1A] mb-3 font-heading">
                “The best investment this summer is your child’s growth.”
              </blockquote>
              <p className="text-gray-700 font-semibold font-subheading">
                — Mahara Schools Philosophy
              </p>
            </div>
          </div>
          <div>
            <img
              src="/assets/uploads/chatgpt_image_mar_28_2026_01_57_11_pm_-_copy_10-019d33b8-dc5b-738b-a7fd-bee35eca6e0e-10.png"
              alt="Teacher with children"
              className="rounded-3xl object-cover w-full shadow-xl"
              style={{ minHeight: "300px" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
