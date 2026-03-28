import { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(): TimeLeft {
  const target = new Date("2026-06-01T00:00:00").getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownStrip() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calcTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(calcTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const blocks = [
    { value: timeLeft.days, label: "DAYS" },
    { value: timeLeft.hours, label: "HRS" },
    { value: timeLeft.minutes, label: "MIN" },
    { value: timeLeft.seconds, label: "SEC" },
  ];

  return (
    <div className="bg-brand-cream py-6 px-4">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
        <p
          className="font-bold text-[#64A0A3] text-lg tracking-wide"
          style={{ fontFamily: "'Fredoka One', cursive" }}
        >
          🏕️ CAMP STARTS IN:
        </p>
        <div className="flex gap-3">
          {blocks.map((b) => (
            <div
              key={b.label}
              className="flex flex-col items-center bg-white rounded-xl px-4 py-3 shadow-md min-w-[64px]"
            >
              <span
                className="text-3xl font-bold text-brand-teal leading-none"
                style={{ fontFamily: "'Fredoka One', cursive" }}
              >
                {String(b.value).padStart(2, "0")}
              </span>
              <span className="text-xs font-bold text-gray-500 mt-1 tracking-widest">
                {b.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
