import { useState } from "react";

const KONDAPUR_URL =
  "https://wa.me/916281708102?text=Hi,%20I%20don't%20want%20my%20child's%20summer%20to%20go%20wasted.%20I%20want%20them%20to%20learn,%20explore%20and%20grow.%20Please%20share%20Mahara%20Summer%20Camp%20details";
const BACHUPALLY_URL =
  "https://wa.me/917488456789?text=Hi,%20I%20am%20looking%20for%20a%20summer%20program%20that%20builds%20confidence,%20creativity%20and%20skills%20in%20my%20child.%20Please%20share%20details";

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {open && (
        <div className="flex flex-col items-end gap-2 mb-1">
          <a
            href={KONDAPUR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-gray-900 font-bold rounded-full py-2 px-4 shadow-xl text-sm border border-green-200 hover:bg-green-50 transition-colors"
            style={{ fontFamily: "'Nunito', sans-serif" }}
          >
            📍 Kondapur
          </a>
          <a
            href={BACHUPALLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-gray-900 font-bold rounded-full py-2 px-4 shadow-xl text-sm border border-green-200 hover:bg-green-50 transition-colors"
            style={{ fontFamily: "'Nunito', sans-serif" }}
          >
            📍 Bachupally
          </a>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-14 h-14 bg-brand-teal rounded-full flex items-center justify-center shadow-2xl animate-whatsapp-pulse focus:outline-none"
        aria-label="Chat on WhatsApp"
        data-ocid="floating.whatsapp.button"
      >
        <svg
          className="w-8 h-8 text-white"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.555 4.122 1.524 5.855L.057 23.214a.75.75 0 00.923.923l5.36-1.467A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.659-.514-5.18-1.41l-.37-.218-3.83 1.048 1.048-3.83-.218-.37A9.944 9.944 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
        </svg>
      </button>
    </div>
  );
}
