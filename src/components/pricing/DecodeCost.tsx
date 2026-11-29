"use client";

import { useState } from "react";

// Prices as published on decode.braininteracts.com/pricing. 1 credit = ₹1.
const LEVELS = [
  { key: "fresher", label: "Fresher", years: "0–2 years", credits: 100 },
  { key: "intermediate", label: "Intermediate", years: "3–7 years", credits: 200 },
  { key: "senior", label: "Senior", years: "8+ years", credits: 300 },
] as const;
const VALUE_CREDITS = 100;
const BIG_FIVE = 1000;
const LEADERSHIP = 1500;

/** Per person: skills × level price + company values + optional add-ons. Then × people. */
export function DecodeCost() {
  const [level, setLevel] = useState<(typeof LEVELS)[number]["key"]>("fresher");
  const [people, setPeople] = useState(20);
  const [skills, setSkills] = useState(5);
  const [values, setValues] = useState(0);
  const [bigFive, setBigFive] = useState(false);
  const [leadership, setLeadership] = useState(false);
  const per =
    Math.max(0, skills) * LEVELS.find((l) => l.key === level)!.credits +
    Math.min(5, Math.max(0, values)) * VALUE_CREDITS +
    (bigFive ? BIG_FIVE : 0) +
    (leadership ? LEADERSHIP : 0);
  const total = Math.max(0, people) * per;
  const fmt = (n: number) => n.toLocaleString("en-IN");
  const num = "mt-1 block rounded-md border border-rule-strong px-3 py-2 text-[15px] text-ink";

  return (
    <div>
      <div className="grid grid-cols-3 gap-2.5" role="radiogroup" aria-label="Experience level">
        {LEVELS.map((l) => (
          <button
            key={l.key}
            type="button"
            role="radio"
            aria-checked={level === l.key}
            onClick={() => setLevel(l.key)}
            className={`rounded-lg border bg-white p-3 text-left ${level === l.key ? "border-amber ring-1 ring-amber" : "border-rule"}`}
          >
            <span className="block text-[14px] font-semibold text-ink">{l.label}</span>
            <span className="block text-[12.5px] text-ink-muted">{l.credits} credits / skill</span>
            <span className="block text-[11.5px] text-ink-muted">{l.years}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-lg bg-white p-4">
        <p className="m-0 text-[14px] font-semibold text-ink">Work out an assessment&rsquo;s cost</p>
        <div className="mt-3 grid grid-cols-3 gap-3">
          <label className="text-[12px] text-ink-muted">
            People
            <input type="number" min={1} value={people} onChange={(e) => setPeople(Number(e.target.value))} className={`${num} w-full`} />
          </label>
          <label className="text-[12px] text-ink-muted">
            Job skills
            <input type="number" min={1} value={skills} onChange={(e) => setSkills(Number(e.target.value))} className={`${num} w-full`} />
          </label>
          <label className="text-[12px] text-ink-muted">
            Company values
            <input type="number" min={0} max={5} value={values} onChange={(e) => setValues(Number(e.target.value))} className={`${num} w-full`} />
          </label>
        </div>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] text-ink">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={bigFive} onChange={(e) => setBigFive(e.target.checked)} className="h-4 w-4 accent-[#F5A524]" />
            Big Five game (+{fmt(BIG_FIVE)})
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={leadership} onChange={(e) => setLeadership(e.target.checked)} className="h-4 w-4 accent-[#F5A524]" />
            Leadership game (+{fmt(LEADERSHIP)})
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-rule pt-3" aria-live="polite">
          <span className="text-[13px] text-ink-muted">{fmt(per)} credits per person</span>
          <span>
            <span className="font-display text-[22px] font-semibold text-ink">{fmt(total)} credits</span>
            <span className="ml-1.5 text-[13px] text-ink-muted">· ₹{fmt(total)}</span>
          </span>
        </div>
        <p className="mt-2 mb-0 text-[12px] text-ink-muted">Six behaviours are measured in every game at no extra cost. Company values are optional, 100 credits each.</p>
      </div>
    </div>
  );
}
