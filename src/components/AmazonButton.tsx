"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

export default function AmazonButton({
  queryUS,
  queryES,
  asinUS,
  asinES,
  label = "Check Price on Amazon",
  className = "",
  variant = "primary",
}: {
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  label?: string;
  className?: string;
  variant?: "primary" | "outline";
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl({ queryUS, queryES, asinUS, asinES }, region);
  const storeBadge = region === "ES" ? "Amazon.es" : "Amazon.com";

  const base =
    variant === "outline"
      ? "inline-flex items-center justify-center gap-2 rounded-full border border-[#0f4c5c] bg-white px-5 py-2.5 text-sm font-bold text-[#0f4c5c] transition hover:bg-[#f0f7f6]"
      : "shine inline-flex items-center justify-center gap-2 rounded-full bg-[#d97706] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#b45309]";

  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      data-magnetic
      className={`${base} ${className}`}
    >
      <span>{label}</span>
      <span className="rounded-full bg-black/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide">
        {storeBadge}
      </span>
    </a>
  );
}
