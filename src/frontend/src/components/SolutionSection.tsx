const activities = [
  {
    emoji: "🎨",
    title: "Arts & Crafts",
    desc: "Unleash creativity through painting, clay & more",
    iconBg: "#F4AECF",
    image:
      "/assets/uploads/chatgpt_image_mar_28_2026_01_57_11_pm_-_copy_5-019d33b8-dab2-7088-93aa-002c959dee13-8.png",
  },
  {
    emoji: "🎵",
    title: "Dance & Music",
    desc: "Rhythm, movement and joyful expression",
    iconBg: "#F5E63B",
    image:
      "/assets/uploads/chatgpt_image_mar_28_2026_01_57_11_pm_-_copy_6-019d33b8-da23-70f2-81fc-35a78a6fe959-2.png",
  },
  {
    emoji: "🧠",
    title: "Brain Activities",
    desc: "Puzzles, games & logic to sharpen young minds",
    iconBg: "#7ECFC0",
    image: null,
  },
  {
    emoji: "🗣️",
    title: "Communication Skills",
    desc: "Public speaking, storytelling & confidence",
    iconBg: "#BDDF26",
    image:
      "/assets/uploads/chatgpt_image_mar_28_2026_01_57_11_pm_-_copy_9-019d33b8-da1b-72e1-8350-9cc8e5899079-1.png",
  },
  {
    emoji: "🤝",
    title: "Team Building",
    desc: "Collaboration and social-emotional learning",
    iconBg: "#C4AADB",
    image: null,
  },
  {
    emoji: "🌳",
    title: "Outdoor Fun",
    desc: "Nature walks, games & active exploration",
    iconBg: "#7BA7DC",
    image:
      "/assets/uploads/chatgpt_image_mar_28_2026_01_57_11_pm_-_copy_8-019d33b8-da30-738d-8bfb-60aa606fc3dc-4.png",
  },
];

export default function SolutionSection() {
  return (
    <section className="py-20 bg-brand-blue" id="programs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-heading">
            Welcome to Mahara Summer Camp 2026 🏕️
          </h2>
          <p className="text-white/85 text-lg max-w-2xl mx-auto font-body">
            A summer packed with purpose, play, and personal growth — designed
            by educators who care.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {activities.map((a) => (
            <div
              key={a.title}
              className="bg-white rounded-2xl p-6 shadow-card hover:shadow-lg transition-shadow"
            >
              {a.image && (
                <img
                  src={a.image}
                  alt={a.title}
                  className="w-full h-32 object-cover rounded-xl mb-3"
                />
              )}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-4"
                style={{ background: a.iconBg }}
              >
                {a.emoji}
              </div>
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-2 font-heading">
                {a.title}
              </h3>
              <p className="text-[#666] text-sm font-body">{a.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <div className="inline-block bg-white/20 backdrop-blur-sm text-white rounded-2xl px-8 py-5 shadow-lg border border-white/30">
            <p className="text-xl md:text-2xl font-bold font-heading">
              Not just activities… we build{" "}
              <span className="text-brand-yellow underline decoration-wavy">
                LIFE SKILLS.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
