import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Amazon Associates affiliate disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm sm:p-10">
        <h1 className="font-display text-3xl font-extrabold text-[#111827]">
          Amazon Affiliate Disclosure
        </h1>
        <p className="mt-2 text-xs text-[#6b7280]">Last updated: December 2026</p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#374151]">
          <p className="rounded-2xl border border-[#0d9488]/25 bg-[#f0fdfa] p-4 font-semibold text-[#0f4c5c]">
            As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
          </p>
          <p>
            <strong>{SITE_DOMAIN}</strong> (operated by <strong>{LEGAL_OWNER.name}</strong>,{" "}
            {LEGAL_OWNER.location}, {LEGAL_OWNER.email}) participates in the Amazon Services LLC
            Associates Program (amazon.com, tracking ID <code>airfilterbudget-20</code>) and the
            Amazon EU Associates Programme (amazon.es, tracking ID <code>airfilterbudget-21</code>).
          </p>
          <p>
            When you click a product or replacement filter link on our site and complete a purchase
            on Amazon, we may receive a small referral commission at no additional cost to you. This
            revenue supports our free 1, 3, and 5-year purifier cost calculator and independent
            ownership-cost guides.
          </p>
          <p>
            Our cost math and break-even rankings are driven by hardware pricing, filter replacement
            intervals, and wattage—never by higher commission rates.
          </p>
        </div>
      </div>
    </div>
  );
}
