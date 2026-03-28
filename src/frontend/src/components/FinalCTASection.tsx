const WaIcon = () => (
  <svg
    className="w-5 h-5"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    role="img"
  >
    <title>WhatsApp</title>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.555 4.122 1.524 5.855L.057 23.214a.75.75 0 00.923.923l5.36-1.467A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.659-.514-5.18-1.41l-.37-.218-3.83 1.048 1.048-3.83-.218-.37A9.944 9.944 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
);

export default function FinalCTASection() {
  return (
    <section className="py-24 bg-white text-center" id="contact">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <img
          src="/assets/uploads/chatgpt_image_mar_28_2026_01_57_11_pm_-_copy_12-019d33b8-dae5-7733-8a99-79539fba9693-6.png"
          alt="Celebrating kids group"
          className="w-full rounded-3xl object-cover h-48 md:h-64 shadow-xl mb-8"
        />
        <div className="text-6xl mb-6">🎉</div>
        <h2 className="section-heading mb-4">
          Give Your Child a Summer They'll Never Forget
        </h2>
        <p className="text-[#666] text-lg mb-10 max-w-xl mx-auto font-body">
          Join hundreds of parents who have already seen the Mahara difference.
          Limited spots — act now!
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="tel:+916281708102"
            className="inline-flex items-center gap-2 bg-brand-teal text-white font-bold rounded-full px-6 py-3 text-sm shadow hover:opacity-90 transition-opacity font-subheading"
            data-ocid="cta.call.kondapur.button"
          >
            📞 Call Kondapur
          </a>
          <a
            href="tel:+917488456789"
            className="inline-flex items-center gap-2 bg-brand-purple text-gray-900 font-bold rounded-full px-6 py-3 text-sm shadow hover:opacity-90 transition-opacity font-subheading"
            data-ocid="cta.call.bachupally.button"
          >
            📞 Call Bachupally
          </a>
          <a
            href="https://wa.me/916281708102?text=Hi,%20I%20don't%20want%20my%20child's%20summer%20to%20go%20wasted.%20I%20want%20them%20to%20learn,%20explore%20and%20grow.%20Please%20share%20Mahara%20Summer%20Camp%20details"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white font-bold rounded-full px-6 py-3 text-sm shadow hover:opacity-90 transition-opacity font-subheading"
            data-ocid="cta.whatsapp.kondapur.button"
          >
            <WaIcon /> Enroll – Kondapur
          </a>
          <a
            href="https://wa.me/917488456789?text=Hi,%20I%20am%20looking%20for%20a%20summer%20program%20that%20builds%20confidence,%20creativity%20and%20skills%20in%20my%20child.%20Please%20share%20details"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#128C7E] text-white font-bold rounded-full px-6 py-3 text-sm shadow hover:opacity-90 transition-opacity font-subheading"
            data-ocid="cta.whatsapp.bachupally.button"
          >
            <WaIcon /> Enroll – Bachupally
          </a>
        </div>
      </div>
    </section>
  );
}
