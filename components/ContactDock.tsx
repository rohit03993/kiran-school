function digits(value: string) {
  return value.replace(/[^\d]/g, "");
}

export function ContactDock({ whatsapp, callNumber }: { whatsapp?: string; callNumber?: string }) {
  const wa = digits(whatsapp || "");
  const call = (callNumber || "").trim();
  if (!wa && !call) return null;
  return (
    <div className="fixed bottom-4 right-3 z-[70] flex flex-col gap-2 sm:bottom-6 sm:right-5">
      {wa ? (
        <a
          href={`https://wa.me/${wa}`}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-[#1F8A4C] px-4 py-3 text-sm font-semibold text-white shadow-card"
        >
          WhatsApp
        </a>
      ) : null}
      {call ? (
        <a href={`tel:${call.replace(/[^\d+]/g, "")}`} className="rounded-full bg-gold px-4 py-3 text-sm font-semibold text-maroon shadow-card">
          Call Now
        </a>
      ) : null}
    </div>
  );
}
