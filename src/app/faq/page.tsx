import type { Metadata } from "next";
import Link from "next/link";
import { CtaBlock, FaqList, PageHero } from "@/components/blocks";
import { enquiryHref } from "@/lib/enquiries";
import { routes } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ, People Analytics and Corporate Brain",
  description:
    "Answers to common questions about people analytics, Corporate Brain and Decode: how the science works, accuracy, using it in your organization, data privacy and pricing.",
  alternates: { canonical: routes.faq },
};

type Group = { label: string; title: string; items: { q: string; a: string }[] };

const groups: Group[] = [
  {
    label: "About Corporate Brain",
    title: "About Corporate Brain",
    items: [
      { q: "What is Corporate Brain?", a: "Corporate Brain is a people analytics platform. It links who people are (a Big Five profile, archetype and competency score), what they can do (a technical score from a short Decode workplace game) and what they are working on (projects, tasks, workload and bench time). It then recommends who should do each project and task, and tracks whether the work gets done." },
      { q: "What is people analytics?", a: "People analytics is the use of data about how people work, their skills, working styles, workload and collaboration, to make better decisions about teams, hiring and leadership." },
      { q: "How is Corporate Brain different from a psychometric test?", a: "A test stops at the report. In Corporate Brain, assessments are the input: fit scores decide who is recommended for a project, a task or a move off the bench, managers get a queue of next actions, and work only counts as done once a reviewer approves it." },
      { q: "Which departments can use Corporate Brain?", a: "All of them. People are grouped by vertical, and the balance between personality and technical results can be set for the whole company, for each of 12 departments from Sales to Procurement, or for one person." },
      { q: "Can it carry our own brand?", a: "Yes. Leadership can set your logo, colours and company name in Settings, and each customer runs in its own workspace." },
      { q: "What is a working-style archetype?", a: "An archetype is a short name for how someone tends to work, such as Elite, Integrator or Executor. There are ten. Every person gets a primary archetype, the closest match to their Big Five scores, and a secondary one when the next match is close. It's a starting point for a conversation, never a label." },
    ],
  },
  {
    label: "Results and accuracy",
    title: "Results and accuracy",
    items: [
      { q: "Is the Big Five reliable for workplace decisions?", a: "The Big Five is the most widely researched model of personality. Corporate Brain treats results as one input alongside interviews, work samples and performance records, never the only one." },
      { q: "Can employees fake their answers?", a: "Self-reported answers can be shaded, especially in hiring. Corporate Brain marks borderline scores and adds Decode, a workplace game that shows what people do rather than what they say. Test integrity signals show how each test was taken, as a prompt for a conversation, never an automatic fail." },
      { q: "How long does an assessment take?", a: "The free snapshot on our website takes about 4 minutes: 20 short statements. Inside Corporate Brain you set a time limit for each assessment, with optional extra time; about 8 minutes is typical and 15 is recommended." },
      { q: "Do results change over time?", a: "Yes. Managers get a list of people due for reassessment, and employees can see how their traits change on a retake in My work plan." },
    ],
  },
  {
    label: "Using it",
    title: "Using it in your organization",
    items: [
      { q: "How does task allocation work?", a: "When a manager types a task name, Corporate Brain suggests who fits it best. On a project, recommended people are ranked by % fit, with their current load and bench status. A manager always decides." },
      { q: "What is the bench?", a: "Everyone with no active task, plus anyone Leadership has moved there. Each person shows a best-fit project and a next-best use, so idle time becomes capacity before you hire." },
      { q: "Can we use Corporate Brain for hiring?", a: "Yes. Create an opening and link it to the project that needs it, send candidates the same assessments as employees, compare up to four people side by side, and keep selected profiles and exit records." },
      { q: "Can we export reports?", a: "Yes. Reports can be exported and printed, and results and the Alert report export to Excel or CSV." },
      { q: "Does it integrate with our HR system?", a: "Yes. Leadership creates a secret key that lets your HR tool, or Zapier, Make or n8n, add new people and update existing ones automatically. Slack and calendar connections are planned, not live yet." },
    ],
  },
  {
    label: "Data and privacy",
    title: "Data and privacy",
    items: [
      { q: "Is employee data secure?", a: "Every customer gets its own workspace and database, results are shown by role, and Leadership sets the password policy and login controls." },
      { q: "Is Corporate Brain aligned with India's DPDP Act?", a: "Our privacy practices are designed around the DPDP Act, including notice, consent, correction and erasure, and a grievance contact. In the product, anyone can ask for their results, a correction or deletion, or withdraw consent from Settings." },
      { q: "Who can see an employee's results?", a: "Employees can always see their own results. Managers and leaders see only what their role needs, and integrity photos and the activity record are for Leadership only." },
    ],
  },
  {
    label: "About Decode",
    title: "About Decode",
    items: [
      { q: "What is Decode?", a: "Decode is our game-based assessment. Instead of a quiz, the person plays a short working day set in their own industry and role, and HR gets a report on their job skills and work behaviour. It is also the technical test inside Corporate Brain." },
      { q: "Which industries and roles does it cover?", a: "14 industries, each with its own game, such as Branch Counter for banking or Incident Room for IT and software, and 90 roles, each at Fresher, Intermediate and Senior level." },
      { q: "What does the report show?", a: "An overall score out of 100 with a band (Strong, Proficient or Developing), a score for each job skill and behaviour, interview questions on the gaps, signals about pace and pressure, and a breakdown of every answer. A development plan is made automatically from the lowest scores." },
      { q: "Do candidates need an account?", a: "No. They get a link by email or WhatsApp and play in the browser. Scores are never shown to them during the game." },
    ],
  },
  {
    label: "Pricing",
    title: "Pricing",
    items: [
      { q: "How much does Corporate Brain cost?", a: "₹10,000 per Leadership user, ₹5,000 per Manager user and ₹2,000 per Employee user, per month, plus credits for assessments, sold separately." },
      { q: "How much does Decode cost?", a: "There is no subscription or seat fee. You buy credits (1 credit = ₹1) and they are used only when you send an assessment: 100, 200 or 300 credits per job skill for Fresher, Intermediate or Senior roles, 100 per company value, 1,000 for the Big Five game and 1,500 for the Leadership game." },
      { q: "Is there a free version?", a: "You can take the free 4-minute working-style snapshot on our website. For your team, ask us for a custom quote." },
    ],
  },
];

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) => g.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } }))),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        trail={[{ label: "Home", href: routes.home }, { label: "FAQ" }]}
        label={{ icon: "target", text: "Frequently asked questions", color: "gold" }}
        title="Answers about people analytics and"
        accent="Corporate Brain."
        lead="Everything buyers usually ask before a demo, from how the science works to pricing and data privacy."
      >
        <p className="mt-6 text-on-navy-muted">
          Jump to:{" "}
          {groups.map((g, i) => (
            <span key={g.title}>
              {i > 0 && " · "}
              <Link href={`#faq-${i}`} className="text-on-navy-soft underline">
                {g.title}
              </Link>
            </span>
          ))}
        </p>
      </PageHero>
      {groups.map((g, i) => (
        <div key={g.title} id={`faq-${i}`} className="scroll-mt-20">
          <FaqList tone={i % 2 === 0 ? "light" : "dark"} label={{ icon: "target", text: g.label, color: i % 2 === 0 ? "link" : "lime" }} title={g.title} items={g.items} />
        </div>
      ))}
      <CtaBlock tone="dark" title="Still have a question?" text="Our team will answer it on a short call." actions={[{ label: "Ask us a question", href: enquiryHref("question") }]} />
    </>
  );
}
