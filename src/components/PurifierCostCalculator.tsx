"use client";

import { useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";

interface PurifierInput {
  name: string;
  unitPrice: number;
  filterPrice: number;
  filterIntervalMonths: number;
  watts: number;
  queryUS: string;
  queryES: string;
  filterQueryUS: string;
  filterQueryES: string;
}

interface PresetPair {
  id: string;
  label: string;
  subtitle: string;
  purifierA: PurifierInput;
  purifierB: PurifierInput;
}

const PRESETS: PresetPair[] = [
  {
    id: "levoit-vs-coway",
    label: "Levoit Core 300 vs Coway AP-1512HH",
    subtitle: "Budget upfront unit vs Eco-mode workhorse",
    purifierA: {
      name: "Levoit Core 300",
      unitPrice: 99,
      filterPrice: 30,
      filterIntervalMonths: 6,
      watts: 35,
      queryUS: "Levoit Core 300 Air Purifier",
      queryES: "Levoit Core 300 Purificador de Aire",
      filterQueryUS: "Levoit Core 300 replacement filter",
      filterQueryES: "Levoit Core 300 filtro recambio",
    },
    purifierB: {
      name: "Coway Airmega AP-1512HH",
      unitPrice: 189,
      filterPrice: 42,
      filterIntervalMonths: 12,
      watts: 22,
      queryUS: "Coway Airmega AP-1512HH Air Purifier",
      queryES: "Coway Airmega AP-1512HH Purificador",
      filterQueryUS: "Coway AP-1512HH replacement filter",
      filterQueryES: "Coway AP-1512HH filtro recambio",
    },
  },
  {
    id: "winix-vs-blueair",
    label: "Winix 5500-2 vs Blueair 211i Max",
    subtitle: "Washable AOC carbon vs High-CADR large room",
    purifierA: {
      name: "Winix 5500-2",
      unitPrice: 169,
      filterPrice: 44,
      filterIntervalMonths: 12,
      watts: 28,
      queryUS: "Winix 5500-2 Air Purifier",
      queryES: "Winix 5500-2 Purificador Aire",
      filterQueryUS: "Winix 5500-2 replacement filter 115115",
      filterQueryES: "Winix 5500-2 filtro recambio",
    },
    purifierB: {
      name: "Blueair Blue Pure 211i Max",
      unitPrice: 319,
      filterPrice: 68,
      filterIntervalMonths: 6,
      watts: 26,
      queryUS: "Blueair Blue Pure 211i Max Air Purifier",
      queryES: "Blueair Blue Pure 211i Max Purificador",
      filterQueryUS: "Blueair 211i Max replacement filter",
      filterQueryES: "Blueair 211i Max filtro recambio",
    },
  },
  {
    id: "dyson-vs-medify",
    label: "Dyson Purifier Cool vs Medify MA-40",
    subtitle: "Premium designer tower vs H13 workhorse",
    purifierA: {
      name: "Dyson Purifier Cool TP07",
      unitPrice: 549,
      filterPrice: 79,
      filterIntervalMonths: 12,
      watts: 38,
      queryUS: "Dyson Purifier Cool TP07",
      queryES: "Dyson Purifier Cool TP07",
      filterQueryUS: "Dyson TP07 replacement HEPA carbon filter",
      filterQueryES: "Dyson TP07 filtro recambio",
    },
    purifierB: {
      name: "Medify MA-40 H13",
      unitPrice: 219,
      filterPrice: 55,
      filterIntervalMonths: 6,
      watts: 34,
      queryUS: "Medify MA-40 Air Purifier",
      queryES: "Medify MA-40 Purificador Aire",
      filterQueryUS: "Medify MA-40 replacement filter",
      filterQueryES: "Medify MA-40 filtro recambio",
    },
  },
];

function computeHorizonCost(
  p: PurifierInput,
  years: 1 | 3 | 5,
  hoursPerDay: number,
  ratePerKwh: number
) {
  const months = years * 12;
  const interval = Math.max(1, p.filterIntervalMonths);
  // First filter comes with the unit; additional replacements start after each full interval
  const replacementsNeeded = Math.max(0, Math.floor((months - 1) / interval));
  const filterCost = replacementsNeeded * p.filterPrice;
  const kwhPerYear = (p.watts * hoursPerDay * 365) / 1000;
  const electricityCost = kwhPerYear * years * ratePerKwh;
  const total = p.unitPrice + filterCost + electricityCost;

  return {
    unitPrice: p.unitPrice,
    replacementsNeeded,
    filterCost,
    electricityCost,
    total,
  };
}

function findBreakEvenMonth(
  a: PurifierInput,
  b: PurifierInput,
  hoursPerDay: number,
  ratePerKwh: number
): { month: number; cheaperInitially: "A" | "B"; cheaperLongTerm: "A" | "B" } | null {
  const monthlyElecA = ((a.watts * hoursPerDay * 365) / 1000 / 12) * ratePerKwh;
  const monthlyElecB = ((b.watts * hoursPerDay * 365) / 1000 / 12) * ratePerKwh;

  const initialDiff = a.unitPrice - b.unitPrice;
  if (Math.abs(initialDiff) < 0.01) return null;

  const cheaperInitially: "A" | "B" = a.unitPrice < b.unitPrice ? "A" : "B";
  const intervalA = Math.max(1, a.filterIntervalMonths);
  const intervalB = Math.max(1, b.filterIntervalMonths);

  for (let m = 1; m <= 60; m++) {
    const filtersA = Math.floor((m - 1) / intervalA) * a.filterPrice;
    const filtersB = Math.floor((m - 1) / intervalB) * b.filterPrice;
    const cumA = a.unitPrice + filtersA + monthlyElecA * m;
    const cumB = b.unitPrice + filtersB + monthlyElecB * m;

    if (cheaperInitially === "A" && cumA > cumB) {
      return { month: m, cheaperInitially: "A", cheaperLongTerm: "B" };
    }
    if (cheaperInitially === "B" && cumB > cumA) {
      return { month: m, cheaperInitially: "B", cheaperLongTerm: "A" };
    }
  }
  return null;
}

export default function PurifierCostCalculator() {
  const [selectedPreset, setSelectedPreset] = useState(PRESETS[0].id);
  const [purifierA, setPurifierA] = useState<PurifierInput>(PRESETS[0].purifierA);
  const [purifierB, setPurifierB] = useState<PurifierInput>(PRESETS[0].purifierB);
  const [hoursPerDay, setHoursPerDay] = useState(16);
  const [ratePerKwh, setRatePerKwh] = useState(0.16);
  const [horizon, setHorizon] = useState<1 | 3 | 5>(5);

  const applyPreset = (preset: PresetPair) => {
    setSelectedPreset(preset.id);
    setPurifierA(preset.purifierA);
    setPurifierB(preset.purifierB);
  };

  const results = useMemo(() => {
    const res1A = computeHorizonCost(purifierA, 1, hoursPerDay, ratePerKwh);
    const res1B = computeHorizonCost(purifierB, 1, hoursPerDay, ratePerKwh);
    const res3A = computeHorizonCost(purifierA, 3, hoursPerDay, ratePerKwh);
    const res3B = computeHorizonCost(purifierB, 3, hoursPerDay, ratePerKwh);
    const res5A = computeHorizonCost(purifierA, 5, hoursPerDay, ratePerKwh);
    const res5B = computeHorizonCost(purifierB, 5, hoursPerDay, ratePerKwh);
    const breakEven = findBreakEvenMonth(purifierA, purifierB, hoursPerDay, ratePerKwh);

    return {
      1: { a: res1A, b: res1B },
      3: { a: res3A, b: res3B },
      5: { a: res5A, b: res5B },
      breakEven,
    };
  }, [purifierA, purifierB, hoursPerDay, ratePerKwh]);

  const active = results[horizon];
  const savings = Math.abs(active.a.total - active.b.total);
  const winner = active.a.total <= active.b.total ? purifierA.name : purifierB.name;

  return (
    <section
      id="calculator"
      className="rounded-3xl border border-[#dce6e3] bg-white p-5 shadow-md sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#eef3f1] pb-6 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#ccfbf1] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0f4c5c]">
            Interactive 1 · 3 · 5 Year TCO Calculator
          </span>
          <h2 className="font-display mt-3 text-2xl font-extrabold text-[#111827] sm:text-3xl">
            Compare Two Air Purifiers Over 1, 3, or 5 Years
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#4b5563]">
            See when a cheaper upfront purifier actually costs more once replacement HEPA/carbon
            filters and daily electricity add up.
          </p>
        </div>

        {/* Horizon Toggle */}
        <div className="inline-flex rounded-full border border-[#dce6e3] bg-[#f6faf9] p-1">
          {([1, 3, 5] as const).map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setHorizon(yr)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                horizon === yr
                  ? "bg-[#0f4c5c] text-white shadow-sm"
                  : "text-[#4b5563] hover:text-[#111827]"
              }`}
            >
              {yr} {yr === 1 ? "Year" : "Years"}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Presets */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#6b7280]">
          Popular Matchups:
        </span>
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => applyPreset(preset)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedPreset === preset.id
                ? "border-[#0d9488] bg-[#ccfbf1]/60 text-[#0f4c5c]"
                : "border-[#dce6e3] bg-white text-[#4b5563] hover:border-[#0d9488]"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Shared Usage Controls */}
      <div className="mt-6 grid gap-4 rounded-2xl border border-[#dce6e3] bg-[#f6faf9] p-4 sm:grid-cols-2">
        <div>
          <div className="flex items-center justify-between text-xs font-bold text-[#111827]">
            <label htmlFor="hours-slider">Daily Runtime</label>
            <span className="text-[#0f4c5c]">{hoursPerDay} hrs / day</span>
          </div>
          <input
            id="hours-slider"
            type="range"
            min={4}
            max={24}
            step={1}
            value={hoursPerDay}
            onChange={(e) => setHoursPerDay(Number(e.target.value))}
            className="mt-2 w-full accent-[#0d9488]"
          />
          <p className="mt-1 text-[11px] text-[#6b7280]">
            24 hrs/day = continuous operation · 8–12 hrs = bedroom overnight
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs font-bold text-[#111827]">
            <label htmlFor="kwh-rate">Electricity Rate ($ / kWh)</label>
            <span className="text-[#0f4c5c]">${ratePerKwh.toFixed(2)} / kWh</span>
          </div>
          <input
            id="kwh-rate"
            type="number"
            min={0.05}
            max={0.6}
            step={0.01}
            value={ratePerKwh}
            onChange={(e) => setRatePerKwh(Math.max(0.01, Number(e.target.value) || 0.16))}
            className="mt-2 w-full rounded-xl border border-[#dce6e3] bg-white px-3 py-1.5 text-sm font-semibold text-[#111827]"
          />
          <p className="mt-1 text-[11px] text-[#6b7280]">
            US average is ~$0.16/kWh (CA/NE ~$0.28–$0.35/kWh)
          </p>
        </div>
      </div>

      {/* Side-by-Side Purifier Cards */}
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {[
          { key: "A" as const, data: purifierA, setter: setPurifierA, res: active.a },
          { key: "B" as const, data: purifierB, setter: setPurifierB, res: active.b },
        ].map(({ key, data, setter, res }) => {
          const isCheaper =
            (key === "A" && active.a.total <= active.b.total) ||
            (key === "B" && active.b.total < active.a.total);

          return (
            <div
              key={key}
              className={`rounded-2xl border p-5 transition ${
                isCheaper
                  ? "border-[#0d9488] bg-[#f0fdfa]/50 shadow-sm"
                  : "border-[#dce6e3] bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#6b7280]">
                  Purifier {key}
                </span>
                {isCheaper && (
                  <span className="rounded-full bg-[#0d9488] px-2.5 py-0.5 text-[11px] font-bold text-white">
                    Lowest {horizon}-Year Cost
                  </span>
                )}
              </div>

              <input
                type="text"
                value={data.name}
                onChange={(e) => setter({ ...data, name: e.target.value })}
                aria-label={`Purifier ${key} Name`}
                className="font-display mt-2 w-full rounded-xl border border-[#dce6e3] bg-white px-3 py-2 text-base font-bold text-[#111827]"
              />

              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <label className="block">
                  <span className="font-semibold text-[#4b5563]">Unit Price ($)</span>
                  <input
                    type="number"
                    min={0}
                    value={data.unitPrice}
                    onChange={(e) => setter({ ...data, unitPrice: Math.max(0, Number(e.target.value) || 0) })}
                    className="mt-1 w-full rounded-lg border border-[#dce6e3] bg-white px-2.5 py-1.5 font-semibold text-[#111827]"
                  />
                </label>

                <label className="block">
                  <span className="font-semibold text-[#4b5563]">Filter Pack Price ($)</span>
                  <input
                    type="number"
                    min={0}
                    value={data.filterPrice}
                    onChange={(e) => setter({ ...data, filterPrice: Math.max(0, Number(e.target.value) || 0) })}
                    className="mt-1 w-full rounded-lg border border-[#dce6e3] bg-white px-2.5 py-1.5 font-semibold text-[#111827]"
                  />
                </label>

                <label className="block">
                  <span className="font-semibold text-[#4b5563]">Filter Change (Months)</span>
                  <input
                    type="number"
                    min={1}
                    max={36}
                    value={data.filterIntervalMonths}
                    onChange={(e) =>
                      setter({ ...data, filterIntervalMonths: Math.max(1, Number(e.target.value) || 6) })
                    }
                    className="mt-1 w-full rounded-lg border border-[#dce6e3] bg-white px-2.5 py-1.5 font-semibold text-[#111827]"
                  />
                </label>

                <label className="block">
                  <span className="font-semibold text-[#4b5563]">Avg Power Draw (Watts)</span>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={data.watts}
                    onChange={(e) => setter({ ...data, watts: Math.max(1, Number(e.target.value) || 20) })}
                    className="mt-1 w-full rounded-lg border border-[#dce6e3] bg-white px-2.5 py-1.5 font-semibold text-[#111827]"
                  />
                </label>
              </div>

              {/* Cost Breakdown */}
              <div className="mt-5 rounded-xl border border-[#dce6e3] bg-white p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6b7280]">
                    {horizon}-Year Total Cost
                  </span>
                  <span className="font-display text-2xl font-extrabold text-[#0f4c5c]">
                    ${res.total.toFixed(0)}
                  </span>
                </div>
                <dl className="mt-3 space-y-1.5 text-xs text-[#4b5563]">
                  <div className="flex justify-between">
                    <dt>Upfront Unit</dt>
                    <dd className="font-semibold text-[#111827]">${res.unitPrice.toFixed(0)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Replacement Filters ({res.replacementsNeeded}×)</dt>
                    <dd className="font-semibold text-[#111827]">${res.filterCost.toFixed(0)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Electricity ({horizon} yr @ {hoursPerDay}h/day)</dt>
                    <dd className="font-semibold text-[#111827]">${res.electricityCost.toFixed(0)}</dd>
                  </div>
                </dl>

                <div className="mt-4 flex flex-wrap gap-2">
                  <AmazonButton
                    queryUS={data.queryUS}
                    queryES={data.queryES}
                    label="Unit Price"
                    className="!px-3.5 !py-2 !text-xs"
                  />
                  <AmazonButton
                    queryUS={data.filterQueryUS}
                    queryES={data.filterQueryES}
                    label="Filters"
                    variant="outline"
                    className="!px-3.5 !py-2 !text-xs"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Verdict & Break-Even Banner */}
      <div className="mt-6 rounded-2xl bg-[#09323d] p-5 text-white sm:p-6">
        <div className="grid gap-4 md:grid-cols-3 md:items-center">
          <div className="md:col-span-2">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
              {horizon}-Year Ownership Verdict
            </p>
            <p className="font-display mt-1 text-xl font-bold sm:text-2xl">
              {winner} saves you ${savings.toFixed(0)} over {horizon}{" "}
              {horizon === 1 ? "year" : "years"}
            </p>
            {results.breakEven ? (
              <p className="mt-1.5 text-sm text-teal-100/90">
                Break-even alert: Purifier {results.breakEven.cheaperInitially} is cheaper on day
                one, but Purifier {results.breakEven.cheaperLongTerm} becomes cheaper overall at{" "}
                <strong className="text-white">Month {results.breakEven.month}</strong>.
              </p>
            ) : (
              <p className="mt-1.5 text-sm text-teal-100/90">
                One unit maintains its total cost lead across the entire 60-month ownership window.
              </p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2 rounded-xl bg-white/10 p-3 text-center text-xs">
            {([1, 3, 5] as const).map((yr) => (
              <div key={yr}>
                <p className="text-teal-200/80">{yr}Y Diff</p>
                <p className="font-display mt-0.5 text-base font-extrabold">
                  ${Math.abs(results[yr].a.total - results[yr].b.total).toFixed(0)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
