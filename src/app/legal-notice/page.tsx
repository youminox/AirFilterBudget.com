import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: `Legal Notice and publisher information for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm sm:p-10">
        <h1 className="font-display text-3xl font-extrabold text-[#111827]">Legal Notice</h1>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#374151]">
          <p>
            <strong>Website:</strong> {SITE_DOMAIN} ({SITE_URL})
          </p>
          <p>
            <strong>Owner &amp; Publisher:</strong> {LEGAL_OWNER.name}
          </p>
          <p>
            <strong>Domicile:</strong> {LEGAL_OWNER.location}
          </p>
          <p>
            <strong>Contact Email:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0f4c5c] underline">
              {LEGAL_OWNER.email}
            </a>
          </p>
          <p>
            {SITE_DOMAIN} is an independent digital publication dedicated to calculating the 1, 3,
            and 5-year total cost of ownership of residential air purifiers and replacement filters.
          </p>
        </div>
      </div>
    </div>
  );
}
