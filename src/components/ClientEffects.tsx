"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ClientEffects({ stickyBar = true }: { stickyBar?: boolean }) {
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px" }
    );

    const scan = () => {
      document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    };
    scan();

    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    const fine =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let magnet: HTMLElement | null = null;

    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const spot = target?.closest?.(".spot") as HTMLElement | null;
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      if (!fine) return;
      const m = target?.closest?.("[data-magnetic]") as HTMLElement | null;
      if (magnet && magnet !== m) {
        magnet.style.transform = "";
        magnet = null;
      }
      if (m) {
        const r = m.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        m.style.transform = `translate(${x * 0.18}px, ${y * 0.25}px)`;
        magnet = m;
      }
    };

    const onLeave = () => {
      if (magnet) magnet.style.transform = "";
      magnet = null;
    };

    const onScroll = () => setShowSticky(window.scrollY > 680);
    onScroll();

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!stickyBar) return null;

  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-30 transition-all duration-500 md:hidden ${
        showSticky ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
      }`}
      aria-hidden={!showSticky}
    >
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#09323d]/95 p-2.5 pl-4 text-white shadow-2xl backdrop-blur-xl">
        <div className="leading-tight">
          <p className="text-[0.68rem] uppercase tracking-wider text-teal-200/80">1, 3 & 5-Year TCO</p>
          <p className="font-display text-sm font-bold">Compare Two Purifiers</p>
        </div>
        <Link
          href="/calculator/"
          className="shine rounded-full bg-[#0d9488] px-4 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#0f766e]"
        >
          Open Calculator
        </Link>
      </div>
    </div>
  );
}
