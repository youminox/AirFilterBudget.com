import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_DOMAIN}, operated by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm sm:p-10">
        <h1 className="font-display text-3xl font-extrabold text-[#111827]">Terms of Service</h1>
        <p className="mt-2 text-xs text-[#6b7280]">Last updated: December 2026</p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#374151]">
          <p>
            By accessing <strong>{SITE_DOMAIN}</strong> ({SITE_URL}), owned by{" "}
            <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}, {LEGAL_OWNER.email}), you
            agree to these Terms of Service.
          </p>
          <h2 className="font-display text-lg font-bold text-[#111827]">1. Informational Purpose</h2>
          <p>
            All air purifier cost calculations, CADR room-sizing estimates, electricity projections,
            and replacement filter compatibility notes on {SITE_DOMAIN} are provided for
            informational and educational purposes only. Always verify filter part numbers and
            electrical ratings with the manufacturer before purchasing.
          </p>
          <h2 className="font-display text-lg font-bold text-[#111827]">2. External Links &amp; Pricing</h2>
          <p>
            Product prices and availability on Amazon.com and Amazon.es change frequently. We make no
            warranty regarding real-time retail pricing on third-party websites.
          </p>
          <h2 className="font-display text-lg font-bold text-[#111827]">3. Intellectual Property</h2>
          <p>
            All original calculator logic, articles, tables, and editorial assets on {SITE_DOMAIN}{" "}
            are the property of {LEGAL_OWNER.name}.
          </p>
        </div>
      </div>
    </div>
  );
}
