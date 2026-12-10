import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE_DOMAIN} and owner ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm sm:p-10">
        <h1 className="font-display text-3xl font-extrabold text-[#111827]">Contact {SITE_DOMAIN}</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
          Have a correction for a purifier&apos;s wattage, filter part number, or replacement
          interval? Reach out to our editorial team directly.
        </p>

        <div className="mt-6 rounded-2xl border border-[#dce6e3] bg-[#f6faf9] p-5 text-sm text-[#111827]">
          <p>
            <strong>Publisher:</strong> {LEGAL_OWNER.name}
          </p>
          <p className="mt-1">
            <strong>Location:</strong> {LEGAL_OWNER.location}
          </p>
          <p className="mt-1">
            <strong>Email:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#0f4c5c] underline">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
