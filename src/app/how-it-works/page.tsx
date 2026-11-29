import type { Metadata } from "next";
import { Band, Checks, Closing, Head, Hero, Steps, accents } from "@/components/v3";
import { enquiryHref } from "@/lib/enquiries";
import { routes } from "@/lib/site";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Corporate Brain links who people are, what they can do and what they are working on, then recommends who should do each project and task, and tracks whether the work gets done.",
  alternates: { canonical: routes.howItWorks },
};

// Source: Corporate Brain product walkthrough of all three portals (Nov 2026).
const loop = [
  { title: "Assess", text: "A Big Five personality test and a short Decode workplace game for the person's industry and role. You set the weighting (50/50 by default) and the time limit." },
  { title: "Understand", text: "Each profile shows the Big Five, a primary and secondary archetype, strengths, watch-outs and a competency score out of 100." },
  { title: "Deploy", text: "Fit scores decide who is recommended for each project, task and bench move. A manager or Leadership makes the call." },
  { title: "Track", text: "Projects and tasks are watched live. Progress only moves when a reviewer approves finished work." },
  { title: "Develop", text: "Role fit and skill gaps become development plans, and a reassessment shows what changed." },
];

const views = [
  {
    label: "Leadership portal",
    price: "₹10,000 / user / month",
    tint: "bg-red-tint text-brand-red",
    items: [
      "A dashboard of what needs a decision today",
      "People directory, org chart and full profiles",
      "Assessments, test integrity and the Alert report",
      "Projects, tasks, hiring and the bench",
      "Plain-language reports and development plans",
      "Settings, your brand and the HR-system connection",
    ],
  },
  {
    label: "Manager portal",
    price: "₹5,000 / user / month",
    tint: "bg-amber-tint text-gold-ink",
    items: [
      "“Your team this week” dashboard",
      "Management actions: check-ins, reassessments, nudges, spare capacity",
      "My Team, the cross-functional directory and team analytics",
      "Team tasks, with best-fit suggestions as you type",
      "Ask Help to find a skill in another team, or Request a hire",
    ],
  },
  {
    label: "Employee portal",
    price: "₹2,000 / user / month",
    tint: "bg-green-tint text-green-ink",
    items: [
      "A dashboard with the single next action",
      "My work plan: progress, SWOT and alerts",
      "Tasks, an 8-week workload chart and a calendar",
      "Find a teammate and request time away",
      "Their own assessment results, always",
    ],
  },
];

const grid = [
  ["Untapped potential", "High potential, low performance. Usually a support or role problem: fix the setup.", "bg-green-tint text-green-ink"],
  ["Needs development", "Performance or skills below target. A first step is suggested for each person.", "bg-amber-tint text-gold-ink"],
  ["Not the right fit right now", "Low potential and low performance. Talk soon about role fit and support.", "bg-red-tint text-brand-red"],
  ["Reassessment due", "No recent result. Send a first or repeat assessment.", "bg-cloud text-ink"],
];

const integrity = [
  "Tab and window switching is recorded",
  "Tests open full screen, and still work on phones that block it",
  "Copy, paste and right-click are disabled",
  "Webcam photos, only after camera permission",
  "Microphone shows loudness only; sound is never recorded",
];

export default function HowItWorksPage() {
  return (
    <>
      <Hero
        crumbs={[{ label: "Home", href: routes.home }, { label: "Platform" }, { label: "How it works" }]}
        eyebrow="How it works"
        title="From who people are to work that gets done."
        lead="Corporate Brain links who people are, what they can do and what they are working on. It recommends who should do each project and task, then tracks whether the work gets done."
        actions={[
          { label: "Get a demo", href: enquiryHref("demo") },
          { label: "Take the free assessment", href: routes.snapshot },
        ]}
        side={
          <div className="rounded-2xl bg-white p-6 text-ink shadow-xl">
            <p className="m-0 text-[11.5px] font-semibold tracking-[0.08em] text-ink-muted uppercase">Recommended people to add</p>
            <strong className="mt-1 block text-[15px]">Plan Q1 product roadmap</strong>
            <ul className="m-0 mt-4 list-none space-y-3 p-0">
              {[
                ["PS", "Priya Sharma", "Integrator · 2 open tasks", "92% fit", "bg-amber-tint text-gold-ink"],
                ["RM", "Rahul Mehta", "Operator · On the bench", "74% fit", "bg-green-tint text-green-ink"],
              ].map(([ini, name, meta, fit, tint]) => (
                <li key={name} className="flex items-center gap-3">
                  <span aria-hidden="true" className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-semibold ${tint}`}>
                    {ini}
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold">{name}</span>
                    <span className="block text-[12.5px] text-ink-muted">{meta}</span>
                  </span>
                  <span className="rounded-full bg-green-tint px-2.5 py-1 text-[12px] font-semibold text-green-ink">{fit}</span>
                </li>
              ))}
            </ul>
            <span className="mt-5 block rounded-lg bg-navy py-2.5 text-center text-[14px] font-semibold text-white">Add to team</span>
            <p className="mt-3 mb-0 text-[11.5px] text-ink-muted">Sample names, for illustration.</p>
          </div>
        }
      />

      <Band>
        <Head
          eyebrow="One loop, five steps"
          title="Assess, understand, deploy, track, develop."
          lead="Assessments are the input, and better staffing, delivery and development decisions are the output. The Deploy step is what a test-only tool leaves out."
        />
        <Steps cols={5} items={loop} />
      </Band>

      <Band tone="navy">
        <Head dark eyebrow="Three portals, one workspace" title="Everyone sees what their role needs." />
        <div className="grid gap-5 md:grid-cols-3">
          {views.map((v, i) => (
            <div key={v.label} className={`rounded-xl border-t-4 bg-white p-6 text-ink ${accents.bar[i]}`}>
              <span className={`inline-block rounded-full px-3 py-1 text-[12.5px] font-semibold ${v.tint}`}>{v.label}</span>
              <p className="mt-2 mb-0 text-[13px] text-ink-muted">{v.price}</p>
              <div className="mt-4">
                <Checks items={v.items} />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-[760px] text-[14.5px] text-on-navy">
          Approvals flow upward. Employees submit finished work, teammate requests and time away to their manager. Managers approve work and act on their
          team. Leadership owns hiring decisions, bench moves, integrity records and company settings.
        </p>
      </Band>

      <Band tone="cloud">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Head eyebrow="Projects" title="Company priorities become projects, watched live." />
            <div className="-mt-3">
              <Checks
                items={[
                  "Alerts are checked from tasks, dates and the team every 30 seconds, such as “Nobody is on this project”",
                  "Recommended people are ranked by % fit, with their current load and bench status",
                  "A schedule bar compares time passed with work done",
                  "Projects split into sub-projects, and progress rolls up from them",
                  "Progress only moves when a reviewer approves the work, so nothing is self-reported",
                ]}
              />
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-[15px] text-ink">Expand distributor network</strong>
              <span className="rounded-full bg-amber-tint px-2.5 py-1 text-[12px] font-semibold text-gold-ink">At risk</span>
            </div>
            <p className="mt-1 mb-0 text-[12.5px] text-ink-muted">Operational · Q3 FY 2026-27 · 18 days left</p>
            <div className="mt-4 space-y-2 text-[13px] text-ink">
              {[
                ["Time passed", 62, "bg-navy"],
                ["Work approved", 41, "bg-amber"],
              ].map(([t, v, c]) => (
                <div key={t as string}>
                  <span className="flex justify-between">
                    <span>{t}</span>
                    <span>{v}%</span>
                  </span>
                  <span className="mt-1 block h-2 rounded-full bg-cloud">
                    <span className={`block h-full rounded-full ${c}`} style={{ width: `${v}%` }} />
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 mb-0 rounded-lg bg-red-tint p-3 text-[13px] text-ink">
              <strong>Alert:</strong> 3 tasks are overdue. Suggested action: add a person with spare capacity.
            </p>
            <p className="mt-3 mb-0 text-[12px] text-ink-muted">Example only.</p>
          </div>
        </div>
      </Band>

      <Band>
        <Head eyebrow="What to do next" title="The platform tells you where to act." />
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="rounded-xl border-t-4 border-brand-red bg-cloud p-6">
            <h3 className="text-[18px] font-semibold text-ink">Bench time becomes capacity</h3>
            <p className="mt-2 text-[14.5px] text-ink-body">
              The bench is everyone with no active task. Each person shows a best-fit project and a next-best use scored out of 100, and a Where to deploy view
              places people project by project, before anyone is hired.
            </p>
          </div>
          <div className="rounded-xl border-t-4 border-amber bg-cloud p-6 lg:col-span-2">
            <h3 className="text-[18px] font-semibold text-ink">The Alert report: a talent grid with next steps</h3>
            <p className="mt-2 text-[14.5px] text-ink-body">
              Potential comes from personality and technical results, with the split set for the company, a department or one person. People are sorted into
              groups, each with a suggested next step, and the report can go to Leadership and managers or out to Excel.
            </p>
            <ul className="m-0 mt-4 grid list-none gap-2.5 p-0 sm:grid-cols-2">
              {grid.map(([t, d, tint]) => (
                <li key={t} className="rounded-lg bg-white p-3.5">
                  <span className={`inline-block rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${tint}`}>{t}</span>
                  <span className="mt-1.5 block text-[13px] text-ink-body">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-5 text-[14.5px] text-ink-body">
          Every report opens with an <strong className="text-ink">“In plain words”</strong> summary before the charts, and every metric has a one-line
          definition.
        </p>
      </Band>

      <Band tone="navy">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Head dark eyebrow="Test integrity" title="Integrity without heavy proctoring." />
            <p className="-mt-4 text-on-navy">
              Each check can be switched on or off. Every check records a signal for a person to review. Nothing fails or blocks anyone automatically, and a
              “Worth a look” result is a prompt for a conversation, not proof.
            </p>
            <ul className="m-0 mt-6 list-none space-y-2.5 p-0 text-[14.5px] text-on-navy">
              <li>Before starting, the person sees exactly what is switched on and ticks one box to agree.</li>
              <li>Photos are deleted after 7, 14 or 30 days, never longer than 30.</li>
              <li>Photos and the activity record are visible to Leadership only.</li>
            </ul>
          </div>
          <div className="rounded-xl bg-white p-6 text-ink">
            <p className="m-0 text-[12px] font-semibold tracking-[0.1em] text-ink-muted uppercase">What can be monitored</p>
            <div className="mt-4">
              <Checks items={integrity} />
            </div>
          </div>
        </div>
      </Band>

      <Band>
        <div className="grid items-center gap-8 rounded-2xl bg-amber-tint p-7 md:grid-cols-[1.4fr_1fr] md:p-10">
          <div>
            <Head eyebrow="Works with Decode" color="amber" title="Technical tests are games, not quizzes." />
            <p className="-mt-4 text-ink-body">
              Decode is the technical test inside Corporate Brain. Pick an industry and role, and the person plays a short workplace game, such as Branch Counter
              for banking or Incident Room for IT. The game score sits beside their Big Five profile.
            </p>
          </div>
          <a href={routes.gamified} className="justify-self-start rounded-lg bg-brand-red px-5 py-3 font-semibold text-white no-underline hover:bg-brand-red-dark md:justify-self-end">
            Explore Decode →
          </a>
        </div>
      </Band>

      <Closing
        title="See Corporate Brain on your own org."
        text="A live walkthrough using your structure, your projects and your teams."
        actions={[
          { label: "Get a demo", href: enquiryHref("demo") },
          { label: "See pricing", href: routes.pricing },
        ]}
      />
    </>
  );
}
