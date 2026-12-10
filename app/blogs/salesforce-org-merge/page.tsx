import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CTASection from "@/app/components/Home/CTASection";
import PageBanner from "@/app/components/PageBanner";
import BlogSlider from "@/app/components/BlogSlider";

const CSS = String.raw`
html { scroll-behavior: smooth; }

.hsc-page {
  --ink: #12182b;
  --muted: #4d566e;
  --paper: #ffffff;
  --wash: #f2f5fa;
  --line: #d9dfeb;
  --brand: #1b3a8f;
  --brand-deep: #0f2566;
  --saffron: #f0a30a;
  --measure: 40.5rem;

  line-height: 1.7;
  color: var(--ink);
  background: var(--paper);
}

.hsc-srOnly {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* Layout */
.hsc-layout {
  max-width: 62rem;
  margin: 0 auto;
  padding: 2.5rem 1.25rem 5rem;
  display: block;
}

.hsc-toc {
  background: var(--wash);
  border-left: 4px solid var(--brand);
  padding: 1rem 1.25rem;
  margin-bottom: 2.5rem;
  line-height: 1.45;
  font-size: 0.95rem;
}
.hsc-tocTitle { font-weight: 700; margin: 0 0 0.5rem; }
.hsc-toc ol { margin: 0; padding-left: 1.2rem; list-style: decimal; }
.hsc-toc li { margin: 0.4rem 0; }
.hsc-toc a { color: var(--ink); text-decoration: none; }
.hsc-toc a:hover { color: var(--brand); text-decoration: underline; }

@media (min-width: 62rem) {
  .hsc-layout {
    display: grid;
    grid-template-columns: 15rem minmax(0, var(--measure));
    column-gap: 4rem;
    align-items: start;
  }
  .hsc-toc {
    position: sticky;
    top: 1.5rem;
    margin-bottom: 0;
    max-height: calc(100vh - 3rem);
    overflow-y: auto;
  }
}

/* Article */
.hsc-article section { scroll-margin-top: 1.5rem; margin-bottom: 3.25rem; counter-reset: step; }
.hsc-article h2 {
  font-size: clamp(1.55rem, 3vw, 2.05rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.015em;
  margin: 0 0 1rem;
  color: var(--brand-deep);
  text-wrap: balance;
}
.hsc-article h3 {
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.3;
  margin: 0 0 0.4rem;
}
.hsc-article p { margin: 0 0 1.1rem; }
.hsc-article a { color: var(--brand); text-underline-offset: 3px; }
.hsc-article a:hover { color: var(--brand-deep); }
.hsc-article :focus-visible,
.hsc-toc a:focus-visible,
.hsc-button:focus-visible {
  outline: 3px solid var(--saffron);
  outline-offset: 3px;
}

/* Stats */
.hsc-stats {
  list-style: none;
  margin: 1.5rem 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
}
.hsc-stats li {
  background: var(--paper);
  padding: 1.1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  margin: 0;
}
.hsc-stats strong {
  font-size: 1.9rem;
  font-weight: 700;
  line-height: 1.2;
  color: var(--brand);
}
.hsc-stats span {
  font-size: 0.95rem;
  line-height: 1.4;
  color: var(--muted);
}

/* FAQ accordion */
.hsc-faqItem {
  border-bottom: 1px solid var(--line);
  padding: 1rem 0;
}
.hsc-faqItem:first-of-type { border-top: 1px solid var(--line); }
.hsc-faqQuestion {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  cursor: pointer;
  list-style: none;
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.4;
  color: var(--ink);
}
.hsc-faqQuestion::-webkit-details-marker { display: none; }
.hsc-faqQuestion::after {
  content: "+";
  flex: 0 0 2rem;
  width: 2rem;
  height: 2rem;
  display: grid;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--brand);
  font-size: 1.45rem;
  font-weight: 400;
  line-height: 1;
}
.hsc-faqItem[open] .hsc-faqQuestion::after { content: "−"; }
.hsc-faqAnswer { padding: 0.85rem 2.75rem 0 0; color: var(--muted); }
.hsc-faqAnswer p { margin: 0; }

/* Callout */
.hsc-callout {
  border-left: 4px solid var(--saffron);
  background: #fff8e6;
  padding: 1rem 1.25rem 0.1rem;
  margin: 1.75rem 0 0;
}

/* Image */
.hsc-figure {
  position: relative;
  aspect-ratio: 16 / 9;
  margin: 1.5rem 0;
  overflow: hidden;
  border: 1px solid var(--line);
}

/* Lists */
.hsc-plainList { padding-left: 1.4rem; margin: 0 0 1.25rem; list-style: disc; }
.hsc-plainList li { margin-bottom: 0.6rem; padding-left: 0.2rem; }
.hsc-plainList li::marker { color: var(--brand); font-weight: 700; }

/* Steps: numbered sequence */
.hsc-step {
  counter-increment: step;
  position: relative;
  padding-left: 3.25rem;
  margin-bottom: 1.75rem;
}
.hsc-step::before {
  content: counter(step);
  position: absolute;
  left: 0;
  top: 0.05rem;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  background: var(--brand);
  color: #fff;
  font-weight: 700;
  display: grid;
  place-items: center;
}

/* Tables */
.hsc-tableWrap {
  overflow-x: auto;
  margin: 1.5rem 0;
  border: 1px solid var(--line);
}
.hsc-tableWrap table {
  width: 100%;
  min-width: 22rem;
  border-collapse: collapse;
  font-size: 0.95rem;
  line-height: 1.45;
}
.hsc-tableWrap th,
.hsc-tableWrap td {
  text-align: left;
  vertical-align: top;
  padding: 0.7rem 0.9rem;
  border-bottom: 1px solid var(--line);
}
.hsc-tableWrap thead th {
  background: var(--brand-deep);
  color: #fff;
  font-weight: 600;
  border-bottom: 0;
}
.hsc-tableWrap tbody th { font-weight: 700; color: var(--brand-deep); background: var(--wash); }
.hsc-tableWrap tbody tr:last-child > * { border-bottom: 0; }

/* CTA */
.hsc-cta {
  background: var(--brand-deep);
  color: #fff;
  padding: 1.75rem 1.5rem 1.5rem;
  margin-top: 2rem;
}
.hsc-cta p { color: #e6ecff; }
.hsc-button {
  display: inline-block;
  background: var(--saffron);
  color: var(--ink) !important;
  font-weight: 700;
  text-decoration: none !important;
  padding: 0.8rem 1.4rem;
  transition: background-color 0.15s ease;
}
.hsc-button:hover { background: #ffc03d; }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .hsc-button { transition: none; }
}
`;


const URL_PATH = "https://www.saasverse.in/blogs/salesforce-org-merge";
const TITLE = "Salesforce Org Merge: When to Do It and How to Plan It | Saasverse";
const DESCRIPTION =
  "Salesforce org merge explained: when to combine two orgs, what has to move, how to keep record IDs intact, and a step by step plan for cutover day.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL_PATH,
    type: "article",
    siteName: "Saasverse",
    images: ["/images/blogs/salesforce-org-merge.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/blogs/salesforce-org-merge.webp"],
  },
};

const toc = [
  { id: "what-is", label: "What is a Salesforce org merge?" },
  { id: "when-to-merge", label: "When should you merge Salesforce orgs, and when not?" },
  { id: "what-moves", label: "What has to move in an org merge?" },
  { id: "plan", label: "How do you plan a Salesforce org merge?" },
  { id: "record-ids", label: "How do you keep record IDs and relationships intact?" },
  { id: "checklist", label: "Org merge cutover checklist" },
  { id: "conclusion", label: "Conclusion" },
  { id: "faq", label: "FAQ" },
];

const stats1 = [
  { value: "75%", label: "Minimum Apex test coverage to deploy code to production (Salesforce Developers)" },
  { value: "29 days", label: "Refresh interval for a Full sandbox, the best place to rehearse (Salesforce Help)" },
  { value: "5 GB", label: "Data storage in a Partial Copy sandbox, enough for a sample load test (Salesforce Help)" },
];

const decisionTable = {
  head: ["Option", "Good fit when", "Watch out for"],
  rows: [
    ["Merge into one org", "Shared customers, shared sales or service teams, leadership wants one pipeline and one set of reports", "Process agreement takes time; the biggest one-off effort of the three"],
    ["Keep separate orgs", "Units sell different things to different customers, legal or regional rules require separation, a unit may be sold", "Duplicate admin work, two release cycles, reporting across orgs stays manual"],
    ["Keep separate and connect", "Some shared data (accounts, products) but different processes; a merge is planned later", "Sync rules and ownership must be clear or the same record changes in both places"],
  ],
};

const componentsTable = {
  head: ["Component", "Usual decision", "Common problem"],
  rows: [
    ["Objects and fields", "Map to target fields; add only fields still in use", "Same field name with different meanings, or different picklist values"],
    ["Record types and page layouts", "Merge where the process is the same; add record types where it isn't", "Copying every layout across and confusing users in the target org"],
    ["Flows, validation rules and Apex", "Rebuild or deploy, then test with target data", "Automation firing during data loads and sending emails or changing owners"],
    ["Profiles and permission sets", "Rebuild access with permission sets in the target org", "Giving merged users more access than they had"],
    ["Data and files", "Load in parent to child order with ID mapping", "Duplicates between the two orgs and lost links between records"],
    ["Reports and dashboards", "Rebuild the ones people actually open", "Moving hundreds of reports nobody has used in a year"],
    ["Integrations", "Repoint to the target org and retest", "A forgotten connection still writing to the old org after cutover"],
    ["Users and licences", "Confirm licence types and counts in the target org", "Missing licences found the week before go-live"],
  ],
};

const faqItems = [
  {
    question: "Can you merge two Salesforce orgs automatically?",
    answer: "No. Salesforce has no built-in tool that combines two orgs. A merge is a migration project: configuration is deployed with metadata tools, records are loaded with a data tool such as Data Loader, and users and integrations are moved on a planned date. Tools help with each step, but the decisions are yours.",
  },
  {
    question: "How long does a Salesforce org merge take?",
    answer: "It depends on data volume, how differently the two orgs are set up, the number of integrations and how quickly both teams agree on one process. A small org with few customizations moves much faster than two heavily customized orgs. A discovery review of both orgs gives you a realistic plan.",
  },
  {
    question: "Which org should be the target in a merge?",
    answer: "Usually the org with more users, cleaner data, the right edition and the setup closest to how the combined business will work. Sometimes neither fits, and a fresh org is cleaner. Write down the reasons for the choice, because both teams will ask why their org was not picked.",
  },
  {
    question: "What happens to record IDs when you merge orgs?",
    answer: "Every record inserted into the target org gets a new Salesforce ID. Store the old ID in a legacy ID field marked as an External ID, load parent records before child records, and use that field to link children to the right parent. Keep the mapping file after go-live for support questions.",
  },
  {
    question: "Do we lose field history when we merge orgs?",
    answer: "Field history tracking records belong to the source org and don't move like normal records. Many teams export old history, keep it in a secure archive or a custom object, and start fresh tracking in the target org. Decide what auditors and managers really need before the merge starts.",
  },
  {
    question: "What is the difference between an org merge and a data migration?",
    answer: "A data migration moves records from one system into Salesforce, often from a spreadsheet or another CRM. An org merge moves records plus configuration, code, users and integrations from one Salesforce org into another, and also has to settle two teams' processes. A merge includes a data migration inside it.",
  },
  {
    question: "Should we connect our Salesforce orgs instead of merging them?",
    answer: "Connecting works when the units share some data, such as accounts or products, but run different processes. It is also a sensible first step when a merge is planned later. The risk is unclear ownership, so decide which org is the source of truth for each shared field.",
  },
  {
    question: "What should we do with the old org after the merge?",
    answer: "Keep it read only for a short, agreed period so users can check old records, then take a final full backup and store it outside Salesforce. After that, cancel the licences and close the org. Make sure no integration or scheduled job still points to it.",
  },
];

function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <ul className="hsc-stats">
      {items.map((s) => (
        <li key={s.label}>
          <strong>{s.value}</strong>
          <span>{s.label}</span>
        </li>
      ))}
    </ul>
  );
}

function Figure({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="hsc-figure">
      <Image
        src={src}
        alt={alt}
        fill
        style={{ objectFit: "cover" }}
        sizes="(min-width: 62rem) 40rem, 100vw"
      />
    </div>
  );
}


function DataTable({
  caption,
  data,
}: {
  caption: string;
  data: { head: string[]; rows: string[][] };
}) {
  return (
    <div className="hsc-tableWrap" role="region" aria-label={caption} tabIndex={0}>
      <table>
        <caption className="hsc-srOnly">{caption}</caption>
        <thead>
          <tr>
            {data.head.map((h, i) => (
              <th key={i} scope="col">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) =>
                c === 0 ? (
                  <th key={c} scope="row">{cell}</th>
                ) : (
                  <td key={c}>{cell}</td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${URL_PATH}#article`,
        headline: "Salesforce Org Merge: When to Combine Two Orgs and How to Plan the Move",
        description: DESCRIPTION,
        url: URL_PATH,
        mainEntityOfPage: URL_PATH,
        image: "https://www.saasverse.in/images/blogs/salesforce-org-merge.webp",
        inLanguage: "en-US",
        keywords: "salesforce org merge, merge salesforce orgs, salesforce org consolidation",
        author: {
          "@type": "Person",
          name: "Poorvi Tailang",
          jobTitle: "Salesforce Developer",
          worksFor: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" },
        },
        publisher: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" },
      },
      {
        "@type": "FAQPage",
        "@id": `${URL_PATH}#faq`,
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.saasverse.in/" },
          { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.saasverse.in/blogs" },
          { "@type": "ListItem", position: 3, name: "Salesforce Org Merge", item: URL_PATH },
        ],
      },
    ],
  };

  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageBanner
        image="/images/banner/banner002.webp"
        title="Salesforce Org Merge: When to Combine Two Orgs and How to Plan the Move"
        description="When to merge Salesforce orgs, what needs to move, and how to plan a safe cutover."
      />

      <div className="hsc-page">
        <div className="hsc-layout">
          <aside className="hsc-toc" aria-label="In this guide">
            <p className="hsc-tocTitle">In this guide</p>
            <ol>
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>{t.label}</a>
                </li>
              ))}
            </ol>
          </aside>

          <article className="hsc-article">
            <section>
              <p >Org Strategy</p>
              <h2>Salesforce Org Merge: When to Combine Two Orgs and How to Plan the Move</h2>
              <p className="hsc-byline">
                By <a href="#author">Poorvi Tailang</a>, Salesforce Developer · Published 10 Dec 2026 · Updated 10 Dec 2026 · 9 min read
              </p>
              <p>
                A Salesforce org merge means moving the configuration, data, users and integrations of one Salesforce org into another, so the business runs on a single org. There is no merge button. It is a migration project: compare both orgs, agree one data model, deploy the metadata, load the data in the right order, then switch users over on a planned date.
              </p>
              <p>
                Org merges usually start with a sentence like "we bought a company and they use Salesforce too." A few months later, sales managers are exporting two pipeline reports into one spreadsheet every Monday, and the same customer sits in both orgs with different owners. This guide explains when a Salesforce org merge makes sense, when it doesn't, what has to move, how to keep record links intact, and a checklist for cutover day.
              </p>
              <div className="hsc-callout">
                <strong>Key takeaways</strong> (checked 9 Dec 2026)
                <ul className="hsc-plainList">
                  <li>Salesforce Developers: the main purpose of the Metadata API is to move metadata between Salesforce orgs, and it doesn't work directly with business data. Records move separately.</li>
                  <li>Salesforce Developers: to deploy Apex, unit tests must cover at least 75% of the code and those tests must pass, so code from the old org needs working tests.</li>
                  <li>Salesforce Help: a Full sandbox copies metadata and all data and can be refreshed every 29 days, which makes it the closest place to rehearse a merge.</li>
                  <li>Records loaded into the target org get new Salesforce IDs, so every merge needs a plan for mapping old IDs to new ones.</li>
                </ul>
              </div>
              <Stats items={stats1} />
            </section>

            <section id="what-is">
              <p >The Basics</p>
              <h2>What Is a Salesforce Org Merge?</h2>
              <p>
                A Salesforce org merge, also called org consolidation, combines two or more separate Salesforce orgs into one. One org becomes the target, and the other org's setup and records are rebuilt or loaded into it before the source org is retired.
              </p>
              <p>
                An org is a separate Salesforce environment with its own users, data, settings and licences. Companies end up with more than one for ordinary reasons: an acquisition, a regional team that bought its own org years ago, or a business unit that started on a different edition.
              </p>
              <p>A merge has five parts:</p>
              <ul className="hsc-plainList">
                <li><strong>Metadata:</strong> objects, fields, record types, page layouts, flows, Apex code, permission sets and reports.</li>
                <li><strong>Data:</strong> accounts, contacts, opportunities, cases, custom records, files and activity history.</li>
                <li><strong>Users and access:</strong> who moves, which licence they need, and what they can see in the combined org.</li>
                <li><strong>Integrations:</strong> every system that connects to the source org, from ERP and marketing tools to email sync.</li>
                <li><strong>Process:</strong> two teams that sold, served or reported in different ways now have to agree on one way.</li>
              </ul>
              <p>
                The last part is usually the hardest. The technical moves are well understood; agreeing on one opportunity stage list between two sales teams can take longer.
              </p>
            </section>

            <section id="when-to-merge">
              <p >The Decision</p>
              <h2>When Should You Merge Salesforce Orgs, and When Not?</h2>
              <p>
                Merge when the same customers, products or teams are split across orgs and the business needs one view of them. Keep orgs separate when legal, data residency or very different processes make one org harder to run than two. Connecting the orgs is a middle option.
              </p>
              <DataTable caption="Options for handling multiple Salesforce orgs" data={decisionTable} />
              <p>Signs a merge is worth looking at:</p>
              <ul className="hsc-plainList">
                <li>The same customer exists in both orgs, and teams call each other to ask who owns the account.</li>
                <li>Managers combine reports from two orgs in spreadsheets every week.</li>
                <li>You pay for two sets of admins, releases and AppExchange apps that do the same job.</li>
                <li>Users log in to both orgs to do one piece of work.</li>
              </ul>
              <p>
                Signs to wait or stay separate: the two businesses don't share customers, one org is heavily customized for a regulated process, or nobody can say who will decide on the combined process. If the real need is shared account data, our{" "}
                <Link href="/salesforce-integration-services">Salesforce integration services</Link> team can connect the orgs first and leave the merge decision for later.
              </p>
            </section>

            <section id="what-moves">
              <p >Scope</p>
              <h2>What Has to Move in an Org Merge?</h2>
              <p>
                Everything the source org's users rely on has to be rebuilt, moved or retired: configuration, code, data, files, users, integrations and reports. List each item, decide "move, merge with an existing item, or retire", and give it an owner.
              </p>
              <DataTable caption="Components to review during a Salesforce org merge" data={componentsTable} />
              <p>
                The Salesforce <a href="https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm" rel="nofollow noopener" target="_blank">Metadata API guide</a> says its main purpose is to move metadata between orgs, and that it doesn't work directly with business data. In practice, that means configuration moves with deployment tools, and records move with a data loading tool such as{" "}
                <Link href="/blogs/salesforce-data-loader">Salesforce Data Loader</Link>.
              </p>
            </section>

            <section id="plan">
              <p >The Plan</p>
              <h2>How Do You Plan a Salesforce Org Merge?</h2>
              <p>
                Plan the merge in stages: inventory both orgs, agree the target design, build it in a sandbox, rehearse the data load, train users, then cut over on a fixed date with the source org frozen. Most of the risk is removed by the rehearsal, not by the go-live weekend.
              </p>
              <ol className="hsc-plainList">
                <li><strong>Pick the target org.</strong> Usually the one with more users, cleaner data and the right edition. Write down why, because people will ask.</li>
                <li><strong>Inventory both orgs.</strong> List objects, fields, automation, code, apps, integrations, users and data volumes. Mark what is actually used.</li>
                <li><strong>Agree the combined process.</strong> Sales stages, case statuses, record types and naming rules, signed off by the business owners of both teams.</li>
                <li><strong>Design the data model.</strong> Map every source field to a target field, or mark it as retired. Add a legacy ID field on each object that will receive records.</li>
                <li><strong>Build in a sandbox.</strong> Deploy the new configuration to a sandbox of the target org and test it with real users.</li>
                <li><strong>Check code before you deploy.</strong> The <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_code_coverage_intro.htm" rel="nofollow noopener" target="_blank">Apex testing guide</a> says tests must cover at least 75% of Apex code and pass before deployment, so fix or rewrite weak tests early.</li>
                <li><strong>Rehearse the data load.</strong> Load the full data set into a Full sandbox if you have one, or a sample into a Partial Copy sandbox, and compare record counts.</li>
                <li><strong>Plan cutover.</strong> Pick a date, freeze changes in the source org, agree who loads what and in which order, and write the rollback plan.</li>
                <li><strong>Train users and switch integrations.</strong> Each team gets a short session on what changed for them. Integrations are repointed during cutover.</li>
                <li><strong>Run both orgs read only for a short period,</strong> then archive the source org data and close it.</li>
              </ol>
              <aside className="hsc-callout">
                <p>
                  <strong>Planning a merge after an acquisition?</strong> You can{" "}
                  <Link href="/hire-salesforce-architect">hire a Salesforce architect</Link> from Saasverse to review both orgs, design the combined data model and write the cutover plan your team can follow. We sign an NDA before we look at either org.
                </p>
              </aside>
            </section>

            <section id="record-ids">
              <p >Data</p>
              <h2>How Do You Keep Record IDs and Relationships Intact?</h2>
              <p>
                Records inserted into the target org always get new Salesforce IDs. Store each record's old ID in a legacy ID field, load parent objects before children, and use that field to link child records to the right parent. Check owners, duplicates and dates before each load.
              </p>
              <p>The rules that save the most rework:</p>
              <ul className="hsc-plainList">
                <li><strong>Add a legacy ID field on every object you load.</strong> Mark it as an External ID so you can match and update records by it. Salesforce Help on custom field attributes describes external ID fields as holding record IDs from a system outside Salesforce.</li>
                <li><strong>Load in parent to child order.</strong> For example: users, accounts, contacts, opportunities, opportunity products, cases, then activities and files.</li>
                <li><strong>Map owners first.</strong> Every record needs an active owner in the target org. Decide who owns records of people who are not moving.</li>
                <li><strong>Find duplicates before loading, not after.</strong> Match source accounts and contacts against the target with the same rules you use day to day. Our guide to{" "}
                  <Link href="/blogs/salesforce-duplicate-management">Salesforce duplicate management</Link> covers matching and duplicate rules.</li>
                <li><strong>Pause automation that would misfire.</strong> Welcome emails, assignment rules and flows that change status should not run on migrated records.</li>
                <li><strong>Decide on history.</strong> Old field history and closed records may only need to be archived, not loaded.</li>
              </ul>
              <p>
                Test the full load where you can. <a href="https://help.salesforce.com/s/articleView?id=sf.data_sandbox_environments.htm&amp;type=5" rel="nofollow noopener" target="_blank">Salesforce Help on sandbox types</a> lists the Full sandbox as copying metadata and all data, refreshed every 29 days, while a Partial Copy sandbox holds sample data with 5 GB of data storage.
              </p>
            </section>

            <section id="checklist">
              <p >Checklist</p>
              <h2>Org Merge Cutover Checklist</h2>
              <p>
                A safe cutover has a frozen source org, a rehearsed load order, named owners for every step and a rollback plan. Use this list in the week before go-live.
              </p>
              <ul className="hsc-plainList">
                <li>Business owners from both teams have signed off the combined process and field mapping</li>
                <li>Licences for every moving user are confirmed in the target org</li>
                <li>The full data load has been rehearsed in a sandbox and record counts matched</li>
                <li>Legacy ID fields exist on every object being loaded</li>
                <li>Automation that would email customers or change owners is paused for the load</li>
                <li>Every integration has a named owner and a repoint and test step in the plan</li>
                <li>The source org is frozen for changes, with a date to make it read only</li>
                <li>A backup of the source org is downloaded and stored outside Salesforce</li>
                <li>Users know their login date, what changed and who to ask in the first week</li>
              </ul>
            </section>

            <section id="why-saasverse">
              <p >Why Saasverse</p>
              <h2>Why Saasverse for a Salesforce Org Merge?</h2>
              <ul className="hsc-plainList">
                <li>Salesforce Partner with Navigator Expert status</li>
                <li>50+ certified people across admin, developer, consultant and architect roles</li>
                <li>120+ projects for 41 clients in 19 countries</li>
                <li>ISO 27001 and Cyber Essentials Plus certified</li>
                <li>Offices in Jaipur and Boston</li>
                <li>Rated 5.0 on Clutch</li>
              </ul>
            </section>

            <section id="conclusion">
              <h2>Conclusion: Agree the Process First, Then Move the Data</h2>
              <p>
                A Salesforce org merge works when the business agrees on one way of working before anyone loads a record. Pick the target org, list what each org really uses, map fields with a legacy ID on every object, rehearse the load in a sandbox, and cut over on a fixed date with the source org frozen. If the orgs share little, connecting them may be enough for now. To talk through your options,{" "}
                <Link href="/contact-us">speak to Saasverse about your Salesforce org merge</Link>. We reply within 24 hours.
              </p>
            </section>

            <section id="faq">
              <h2>Frequently Asked Questions</h2>
              {faqItems.map((item) => (
                <details className="hsc-faqItem" key={item.question}>
                  <summary className="hsc-faqQuestion">{item.question}</summary>
                  <div className="hsc-faqAnswer">
                    <p>{item.answer}</p>
                  </div>
                </details>
              ))}
            </section>

            <section id="author" className="hsc-callout">
             
              <div>
                <p className="hsc-authorLabel">About the author</p>
                <p className="hsc-authorName"><strong>Poorvi Tailang</strong></p>
                <p className="hsc-authorRole">Salesforce Developer, Saasverse</p>
                <p>
                  Poorvi is a Salesforce Developer who builds CRM solutions, enterprise integrations and custom applications. She works with newer Salesforce technology such as Agentforce and Einstein AI, and writes about platform updates and development practice.
                </p>
              
              </div>
            </section>
          </article>
        </div>
      </div>

      <BlogSlider />
      <CTASection />
    </div>
  );
}
