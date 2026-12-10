import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, operated by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm sm:p-10">
        <h1 className="font-display text-3xl font-extrabold text-[#111827]">Privacy Policy</h1>
        <p className="mt-2 text-xs text-[#6b7280]">Last updated: December 2026</p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#374151]">
          <p>
            This Privacy Policy explains how <strong>{SITE_DOMAIN}</strong> (accessible at{" "}
            {SITE_URL}), owned and operated by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
            {LEGAL_OWNER.location} (contact: {LEGAL_OWNER.email}), collects, uses, and protects
            information when you visit our website.
          </p>
          <h2 className="font-display text-lg font-bold text-[#111827]">1. Information We Collect</h2>
          <p>
            Our 1, 3, and 5-year air purifier cost calculator runs locally in your browser without
            requiring registration. If you use our online AI Advisor chat widget, we store your chat
            messages and an anonymous browser visitor identifier in Supabase to deliver responses
            and improve guide quality.
          </p>
          <h2 className="font-display text-lg font-bold text-[#111827]">2. Cookies, Advertising &amp; Affiliates</h2>
          <p>
            We use Google AdSense Auto Ads to display advertisements and Amazon Associates links
            (amazon.com and amazon.es) to fund our independent research. Third-party vendors,
            including Google and Amazon, may use cookies to serve ads or track qualifying affiliate
            purchases.
          </p>
          <h2 className="font-display text-lg font-bold text-[#111827]">3. Your Rights &amp; Contact</h2>
          <p>
            You may request access to, correction of, or deletion of any chat or contact data by
            emailing <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0f4c5c] underline">{LEGAL_OWNER.email}</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
