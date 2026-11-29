import type { Metadata } from "next";
import Link from "next/link";
import { Band, Checks, Closing, Head, Hero, accents, btn } from "@/components/v3";
import { enquiryHref } from "@/lib/enquiries";
import { routes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Integrations",
  description:
    "Connect your HR system to Corporate Brain with a secret key, or through Zapier, Make or n8n. Move people and results by Excel or CSV, and send Decode links by email or WhatsApp.",
  alternates: { canonical: routes.integrations },
};

// Status as shown in the product (Nov 2026). Do not present Planned items as live.
const live = [
  {
    title: "HR system",
    product: "Corporate Brain",
    text: "Add new people and update the role, vertical, manager and email of existing ones, automatically, from your HR tool or through Zapier, Make or n8n.",
  },
  {
    title: "Email delivery",
    product: "Corporate Brain and Decode",
    text: "Assessment invitations, reminders and alerts are emailed for you. Decode invitations carry your logo and colours.",
  },
  {
    title: "Excel and CSV",
    product: "Corporate Brain and Decode",
    text: "Import people in bulk, upload a list to send assessments to, and export results and the Alert report to Excel.",
  },
  {
    title: "WhatsApp links",
    product: "Decode",
    text: "Send a candidate their assessment link on WhatsApp, or copy the links, as well as by email. No account or download is needed.",
  },
];

const planned = [
  ["Slack", "Nudges and alerts sent to a channel."],
  ["Calendar", "Due dates and check-ins on people's calendars."],
];

const api = [
  "Up to 500 people in one request",
  "Each person needs a name, role and team; email, manager and skills are optional",
  "Common HR column names such as fullName, jobTitle, department and reportingManager are understood",
  "A dry run checks a request without saving anything",
  "Leadership creates the key, and can replace it or turn it off at any time",
];

export default function IntegrationsPage() {
  return (
    <>
      <Hero
        crumbs={[{ label: "Home", href: routes.home }, { label: "Platform" }, { label: "Integrations" }]}
        eyebrow="Integrations"
        title="Works with the tools your teams already use."
        lead="Connect your HR system to Corporate Brain, move people and results by spreadsheet, and send Decode links the way your candidates already talk."
        actions={[
          { label: "Ask about an integration", href: enquiryHref("integration") },
          { label: "Check compatibility with your stack", href: enquiryHref("compatibility") },
        ]}
      />

      <Band>
        <Head eyebrow="Live now" title="What you can connect today." />
        <div className="grid gap-4 md:grid-cols-2">
          {live.map((c, i) => (
            <div key={c.title} className={`flex flex-col rounded-xl border-t-4 bg-cloud p-6 ${accents.bar[i % 3]}`}>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-[18px] font-semibold text-ink">{c.title}</h3>
                <span className="rounded-full bg-green-tint px-2.5 py-0.5 text-[12px] font-semibold text-green-ink">Live</span>
              </div>
              <p className="mt-1 mb-0 text-[12.5px] font-semibold tracking-[0.06em] text-ink-muted uppercase">{c.product}</p>
              <p className="mt-3 mb-0 text-[14.5px] text-ink-body">{c.text}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band tone="navy">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Head dark eyebrow="HR-system connection" title="Keep Corporate Brain in step with your HR records." />
            <p className="-mt-4 text-on-navy">
              Leadership creates a secret key in Settings. Your HR tool, or an automation in Zapier, Make or n8n, then uses it to add new joiners and keep
              existing people up to date, so your org structure stays current without retyping.
            </p>
          </div>
          <div className="rounded-xl bg-white p-6 text-ink">
            <Checks items={api} />
          </div>
        </div>
      </Band>

      <Band tone="cloud">
        <Head eyebrow="Planned" title="Coming next." lead="These are on our roadmap and are not live yet." />
        <div className="grid gap-4 md:grid-cols-2">
          {planned.map(([t, d]) => (
            <div key={t} className="rounded-xl border border-dashed border-rule-strong bg-white p-6">
              <div className="flex items-center gap-2">
                <h3 className="text-[18px] font-semibold text-ink">{t}</h3>
                <span className="rounded-full bg-amber-tint px-2.5 py-0.5 text-[12px] font-semibold text-gold-ink">Planned</span>
              </div>
              <p className="mt-2 mb-0 text-[14.5px] text-ink-body">{d}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band>
        <div className="grid items-center gap-8 rounded-2xl bg-cloud p-7 md:grid-cols-[1.4fr_1fr] md:p-10">
          <div>
            <Head eyebrow="Don't see yours?" title="Tell us what you use." />
            <p className="-mt-4 text-ink-body">We prioritise the integrations our customers ask for most.</p>
          </div>
          <Link href={enquiryHref("integration")} className={`${btn.red} justify-self-start md:justify-self-end`}>
            Send a request
          </Link>
        </div>
      </Band>

      <Closing
        title="See it running on your stack."
        text="A live walkthrough of Corporate Brain with your own structure and tools."
        actions={[
          { label: "Get a demo", href: enquiryHref("demo") },
          { label: "Read about security", href: routes.trust },
        ]}
      />
    </>
  );
}
