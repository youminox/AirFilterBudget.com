import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  const topTransactional = CLUSTERS.filter((c) => c.type === "transactional");
  const topInformational = CLUSTERS.filter((c) => c.type === "informational");

  return (
    <footer className="mt-16 border-t border-[#dce6e3] bg-[#09323d] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg font-extrabold tracking-tight">{SITE_DOMAIN}</p>
            <p className="mt-2.5 text-sm leading-relaxed text-teal-100/80">
              Independent 1, 3, and 5-year air purifier ownership cost calculator, replacement
              HEPA/carbon filter directories, and room-sizing guides.
            </p>
            <p className="mt-4 text-xs text-teal-200/70">
              {LEGAL_OWNER.location} · {LEGAL_OWNER.email}
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
              Purifier & Filter Guides
            </p>
            <ul className="mt-3 space-y-2 text-sm text-teal-100/85">
              {topTransactional.map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-white hover:underline">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
              Research & Math
            </p>
            <ul className="mt-3 space-y-2 text-sm text-teal-100/85">
              <li>
                <Link href="/calculator/" className="hover:text-white hover:underline">
                  1/3/5-Year Cost Calculator
                </Link>
              </li>
              {topInformational.map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-white hover:underline">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
              Legal & Transparency
            </p>
            <ul className="mt-3 space-y-2 text-sm text-teal-100/85">
              <li>
                <Link href="/affiliate-disclosure/" className="hover:text-white hover:underline">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-white hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-white hover:underline">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal-notice/" className="hover:text-white hover:underline">
                  Legal Notice
                </Link>
              </li>
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="hover:text-white hover:underline">
                  About the Owner
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-teal-200/70 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN}. This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-white underline decoration-teal-300/70 underline-offset-2 hover:text-teal-200"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
          <p>
            As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
          </p>
        </div>
      </div>
    </footer>
  );
}
