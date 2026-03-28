export default function ProblemSection() {
  const bullets = [
    { emoji: "📱", text: "Excess screen time ruining sleep & focus" },
    { emoji: "🛋️", text: "Lazy routines with no structure or purpose" },
    { emoji: "📚", text: "No productive learning during the break" },
    { emoji: "😴", text: "Constant boredom leading to frustration" },
  ];

  return (
    <section className="py-20 bg-white" id="about">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <img
                src="/assets/uploads/chatgpt_image_mar_28_2026_01_57_11_pm_-_copy_7-019d33b8-da16-72ba-8a5a-b2e5e06ec4b6-3.png"
                alt="Kids with devices"
                className="rounded-2xl object-cover h-40 w-full shadow-md"
              />
              <img
                src="/assets/uploads/chatgpt_image_mar_28_2026_01_57_11_pm_-_copy_3-019d33b8-db09-706c-ac4b-b615d7d472ae-7.png"
                alt="Boy watching TV"
                className="rounded-2xl object-cover h-40 w-full shadow-md"
              />
              <img
                src="/assets/uploads/chatgpt_image_mar_28_2026_01_57_11_pm_-_copy_4-019d33b8-dba3-7224-8742-ec4734b66039-9.png"
                alt="Girl bored on couch"
                className="rounded-2xl object-cover h-40 w-full shadow-md"
              />
            </div>
            <p className="text-center font-bold text-lg font-heading text-[#444]">
              Is this your child's summer?
            </p>
          </div>
          <div>
            <h2 className="section-heading mb-6">
              Is Your Child Spending Summer Like This?
            </h2>
            <ul className="space-y-4 mb-8">
              {bullets.map((b) => (
                <li
                  key={b.text}
                  className="flex items-start gap-4 bg-brand-blue-light rounded-2xl p-4"
                >
                  <span className="text-3xl leading-none mt-0.5">
                    {b.emoji}
                  </span>
                  <span className="text-[#444] font-medium text-base font-body">
                    {b.text}
                  </span>
                </li>
              ))}
            </ul>
            <div className="bg-brand-teal-light border-l-4 border-brand-teal rounded-xl p-5">
              <p className="text-brand-teal font-bold text-xl font-heading">
                ✨ This summer can be different.
              </p>
              <p className="text-[#444] mt-2 font-body">
                Mahara Summer Camp transforms idle screen time into real skill
                building — in a safe, nurturing, fun environment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
