"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE_DOMAIN } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

const NAV_LINKS = [
  { href: "/calculator/", label: "Cost Calculator" },
  { href: "/category/model-vs-model-comparisons/", label: "Comparisons" },
  { href: "/category/replacement-filter-guides/", label: "Filters" },
  { href: "/category/room-size-buyers-guides/", label: "By Room Size" },
  { href: "/guides/", label: "Learning Guides" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#dce6e3]/90 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-[#0f4c5c] no-underline">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0f4c5c] to-[#0d9488] text-white shadow-sm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="font-display block text-lg font-extrabold tracking-tight text-[#111827]">
              {SITE_DOMAIN}
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#0d9488]">
              1 · 3 · 5 Year Purifier TCO
            </span>
          </div>
        </Link>

        <nav aria-label="Main Navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[#374151] transition hover:text-[#0f4c5c]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openChat()}
            className="hidden rounded-full border border-[#dce6e3] bg-[#f6faf9] px-3.5 py-2 text-xs font-bold text-[#0f4c5c] transition hover:border-[#0d9488] hover:bg-white sm:inline-flex"
          >
            Ask AI Advisor
          </button>
          <Link
            href="/calculator/"
            data-magnetic
            className="shine hidden rounded-full bg-[#0f4c5c] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#09323d] sm:inline-flex"
          >
            Compare 2 Purifiers
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#dce6e3] text-[#111827] lg:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#dce6e3] bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-semibold text-[#111827] hover:bg-[#f6faf9]"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openChat();
              }}
              className="mt-1 rounded-full bg-[#0d9488] px-4 py-2.5 text-center text-sm font-bold text-white"
            >
              Ask AI Purifier Advisor
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
