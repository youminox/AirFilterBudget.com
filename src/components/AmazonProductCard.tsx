"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  compact = false,
}: {
  product: AmazonProductRecommendation;
  compact?: boolean;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl(product, region);
  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";

  return (
    <aside
      className={`spot rounded-2xl border border-[#dce6e3] bg-white shadow-sm transition hover:border-[#0d9488]/40 ${
        compact ? "p-5" : "p-6 sm:p-7"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-[#ccfbf1] px-3 py-1 text-xs font-bold text-[#0f4c5c]">
          {product.badge}
        </span>
        {product.estimatedPrice && (
          <span className="text-xs font-semibold text-[#4b5563]">
            Typical Range: <strong className="text-[#111827]">{product.estimatedPrice}</strong>
          </span>
        )}
      </div>

      <h3 className="font-display mt-3 text-lg font-bold text-[#111827] sm:text-xl">
        {product.title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#4b5563]">{product.subtitle}</p>

      {!compact && product.features.length > 0 && (
        <ul className="mt-4 space-y-2 text-sm text-[#374151]">
          {product.features.map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0d9488]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#eef3f1] pt-4">
        <span className="text-[11px] text-[#6b7280]">
          Affiliate link ({storeName}) · We may earn a commission at no extra cost to you.
        </span>
        <a
          href={href}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          data-magnetic
          className="shine inline-flex items-center gap-2 rounded-full bg-[#d97706] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#b45309]"
        >
          <span>{product.ctaLabel}</span>
          <span className="rounded-full bg-black/15 px-2 py-0.5 text-[10px] uppercase">
            {storeName}
          </span>
        </a>
      </div>
    </aside>
  );
}
