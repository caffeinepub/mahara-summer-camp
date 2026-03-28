import { useState } from "react";
import { useActor } from "../hooks/useActor";

interface Props {
  onClose: () => void;
}

export default function LeadCaptureModal({ onClose }: Props) {
  const { actor } = useActor();
  const [form, setForm] = useState({ name: "", age: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (actor) {
        await actor.submitLead({
          name: form.name,
          age: form.age,
          phone: form.phone,
          timestamp: BigInt(Date.now() * 1_000_000),
        });
      }
    } catch {
      // Don't block UX on error
    }
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.6)" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      data-ocid="lead.modal"
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
          aria-label="Close"
          data-ocid="lead.close.button"
        >
          ✕
        </button>
        <div className="flex justify-center mb-4">
          <span className="bg-brand-pink text-gray-900 font-bold px-4 py-1 rounded-full text-sm font-subheading">
            🎓 Limited Seats – Enroll Now!
          </span>
        </div>
        {submitted ? (
          <div className="text-center py-6" data-ocid="lead.success_state">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold text-[#1A1A1A] mb-2 font-heading">
              You're All Set!
            </h3>
            <p className="text-[#666] mb-6 font-body">
              We'll contact you soon to confirm your enrollment. Can't wait to
              meet your child! 🌟
            </p>
            <button type="button" onClick={onClose} className="btn-green px-8">
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-[#1A1A1A] text-center mb-2 font-heading">
              Reserve My Child's Spot!
            </h2>
            <p className="text-[#666] text-center text-sm mb-6 font-body">
              Limited spots available — register now before they're gone!
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="parent-name"
                  className="block text-sm font-semibold text-[#444] mb-1 font-subheading"
                >
                  Parent Name *
                </label>
                <input
                  id="parent-name"
                  type="text"
                  required
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-brand-teal font-body"
                  data-ocid="lead.name.input"
                />
              </div>
              <div>
                <label
                  htmlFor="child-age"
                  className="block text-sm font-semibold text-[#444] mb-1 font-subheading"
                >
                  Child's Age *
                </label>
                <select
                  id="child-age"
                  required
                  value={form.age}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, age: e.target.value }))
                  }
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-brand-teal bg-white font-body"
                  data-ocid="lead.age.select"
                >
                  <option value="">Select age</option>
                  {["2", "3", "4", "5", "6", "7", "8", "9", "10", "11+"].map(
                    (a) => (
                      <option key={a} value={a}>
                        {a} years
                      </option>
                    ),
                  )}
                </select>
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-[#444] mb-1 font-subheading"
                >
                  Phone Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  placeholder="+91 XXXXX XXXXX"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, phone: e.target.value }))
                  }
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-brand-teal font-body"
                  data-ocid="lead.phone.input"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full btn-green text-base py-4 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
                data-ocid="lead.submit.button"
              >
                {submitting ? "Submitting..." : "🎯 Reserve My Child's Spot"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
