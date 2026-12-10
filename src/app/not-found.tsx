import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">404 — Page Not Found</p>
      <h1 className="font-display mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
        We couldn&apos;t find that air purifier guide
      </h1>
      <p className="mt-3 text-sm text-[#4b5563]">
        Use our 1, 3, and 5-year air purifier cost calculator or browse our model and filter guides.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#0f4c5c] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#09323d]"
        >
          Go Home
        </Link>
        <Link
          href="/calculator/"
          className="rounded-full border border-[#dce6e3] bg-white px-5 py-2.5 text-sm font-bold text-[#0f4c5c] hover:border-[#0d9488]"
        >
          Open Calculator
        </Link>
      </div>
    </div>
  );
}
