import type { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import PageBanner from "@/app/components/PageBanner";
import CTASection from "@/app/components/Home/CTASection";
import BlogSlider from "@/app/components/BlogSlider";

const display = Bricolage_Grotesque({ variable: "--font-display", display: "swap", subsets: ["latin"] });
const text = Newsreader({ variable: "--font-text", display: "swap", subsets: ["latin"] });

const URL_PATH = "https://www.saasverse.in/blogs/salesforce-flow";
const TITLE = "Salesforce Flow: Types, Examples and How to Build One";
const DESCRIPTION = "Salesforce Flow explained: the main flow types, before-save vs after-save flows, how to build a record-triggered flow and when to use Apex instead.";

const CSS = String.raw`
.hsc-page {
  --ink: #12182b;
  --muted: #4d566e;
  --paper: #ffffff;
  --wash: #f2f5fa;
  --line: #d9dfeb;
  --brand: #1b3a8f;
  --brand-deep: #0f2566;
  --saffron: #f0a30a;
  --measure: 42rem;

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
  max-width: 72rem;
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
}

.hsc-tocTitle {
  font-weight: 700;
  margin: 0 0 0.5rem;
}

.hsc-toc ol {
  margin: 0;
  padding-left: 1.2rem;
}

.hsc-toc li {
  margin: 0.4rem 0;
}

.hsc-toc a {
  color: var(--ink);
  text-decoration: none;
}

.hsc-toc a:hover {
  color: var(--brand);
  text-decoration: underline;
}

@media (min-width: 62rem) {
  .hsc-layout {
    display: grid;
    grid-template-columns: 16rem minmax(0, var(--measure));
    column-gap: 4rem;
    align-items: start;
  }

  .hsc-toc {
    position: sticky;
    top: 1.5rem;
    margin-bottom: 0;
  }
}

/* Article */

.hsc-article section {
  scroll-margin-top: 1.5rem;
  margin-bottom: 3.25rem;
}

.hsc-article h2 {
  line-height: 1.2;
  letter-spacing: -0.015em;
  margin: 0 0 1rem;
  color: var(--brand-deep);
  text-wrap: balance;

  font-weight: 700;
}

.hsc-article h3 {
  line-height: 1.3;
  margin: 0 0 0.5rem;
  color: var(--brand-deep);
  
}

.hsc-article p {
  margin: 0 0 1.1rem;
}

.hsc-article a {
  color: var(--brand);
  text-underline-offset: 3px;
}

.hsc-article a:hover {
  color: var(--brand-deep);
}

.hsc-article :focus-visible,
.hsc-toc a:focus-visible,
.hsc-button:focus-visible,
.hsc-faq summary:focus-visible {
  outline: 3px solid var(--saffron);
  outline-offset: 3px;
}

/* Key takeaways */

.hsc-takeaways {
  background: #f5f7fc;
  border: 1px solid var(--line);
  border-left: 4px solid var(--brand);
  padding: 1.5rem;
  margin: 2rem 0 3rem;
}

.hsc-takeaways h2 {
  margin-bottom: 1rem;
  font-size: 1.4rem;
}

.hsc-takeaways ul {
  margin: 0;
  padding-left: 1.25rem;
}

.hsc-takeaways li {
  margin-bottom: 0.75rem;
}

/* Stats */

.hsc-stats {
  list-style: none;
  margin: 0 0 2rem;
  padding: 0;
  display: grid;
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
}

.hsc-stats li {
  background: var(--paper);
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.hsc-stats strong {
  font-size: 1.8rem;
  line-height: 1.2;
  color: var(--brand);
  
}

.hsc-stats span {
  line-height: 1.4;
  color: var(--muted);
  font-size: 0.95rem;
}

@media (min-width: 40rem) {
  .hsc-stats {
    grid-template-columns: repeat(3, 1fr);
  }

  .hsc-stats li {
    padding: 1.25rem;
  }
}

/* Section labels */

.hsc-kicker {
  display: inline-block;
  color: var(--brand);
  background: #edf1fb;
  padding: 0.3rem 0.7rem;
  margin-bottom: 0.75rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* Callout */

.hsc-callout {
  border-left: 4px solid var(--saffron);
  background: #fff8e6;
  padding: 1rem 1.25rem 0.1rem;
  margin: 1.75rem 0;
}

/* Lists */

.hsc-plainList {
  padding-left: 1.4rem;
  margin: 0 0 1.25rem;
}

.hsc-plainList li {
  margin-bottom: 0.7rem;
  padding-left: 0.2rem;
}

.hsc-plainList li::marker {
  color: var(--brand);
  font-weight: 700;
}

/* Numbered steps */

.hsc-steps {
  counter-reset: step;
  margin: 1.5rem 0;
}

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

.hsc-step ul {
  margin: 0 0 1rem;
  padding-left: 1.2rem;
}

.hsc-step li {
  margin-bottom: 0.4rem;
}

/* Tables */

.hsc-tableWrap {
  overflow-x: auto;
  margin: 1.5rem 0;
  border: 1px solid var(--line);
  border-radius: 0.5rem;
}

.hsc-tableWrap table {
  width: 100%;
  min-width: 36rem;
  border-collapse: collapse;
  line-height: 1.5;
  font-size: 0.95rem;
}

.hsc-tableWrap th,
.hsc-tableWrap td {
  text-align: left;
  vertical-align: top;
  padding: 0.85rem 0.9rem;
  border-bottom: 1px solid var(--line);
}

.hsc-tableWrap thead th {
  background: var(--brand-deep);
  color: #fff;
  font-weight: 600;
  border-bottom: 0;
}

.hsc-tableWrap tbody th {
  font-weight: 700;
  color: var(--brand-deep);
  background: var(--wash);
}

.hsc-tableWrap tbody tr:last-child > * {
  border-bottom: 0;
}

/* Checklist */

.hsc-checklist {
  counter-reset: checklist;
  list-style: none;
  padding: 0;
  margin: 1.5rem 0;
}

.hsc-checklist li {
  counter-increment: checklist;
  position: relative;
  padding: 1rem 1rem 1rem 3.5rem;
  margin-bottom: 0.75rem;
  background: var(--wash);
  border: 1px solid var(--line);
  border-radius: 0.5rem;
}

.hsc-checklist li::before {
  content: counter(checklist);
  position: absolute;
  left: 1rem;
  top: 0.85rem;
  width: 1.8rem;
  height: 1.8rem;
  border-radius: 50%;
  background: var(--brand);
  color: #fff;
  font-weight: 700;
  display: grid;
  place-items: center;
}

/* Images */

.hsc-article img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0.75rem;
  margin: 1.5rem 0;
}

/* CTA */

.hsc-cta {
  background: var(--brand-deep);
  color: #fff;
  padding: 1.75rem 1.5rem 1.5rem;
  margin-top: 2rem;
  border-radius: 0.75rem;
}

.hsc-cta h3 {
  color: #fff;
}

.hsc-button {
  display: inline-block;
  background: var(--saffron);
  color: var(--ink) !important;
  font-weight: 700;
  text-decoration: none !important;
  padding: 0.8rem 1.4rem;
  border-radius: 0.35rem;
  transition: background-color 0.15s ease;
}

.hsc-button:hover {
  background: #ffc03d;
}

/* FAQ */

.hsc-faq details {
  border-top: 1px solid var(--line);
}

.hsc-faq details:last-child {
  border-bottom: 1px solid var(--line);
}

.hsc-faq summary {
  cursor: pointer;
  list-style: none;
  padding: 1rem 2rem 1rem 0;
  font-weight: 600;
  line-height: 1.35;
  position: relative;
}

.hsc-faq summary::-webkit-details-marker {
  display: none;
}

.hsc-faq summary::after {
  content: "+";
  position: absolute;
  right: 0.25rem;
  top: 0.85rem;
  font-size: 1.4rem;
  line-height: 1;
  color: var(--brand);
}

.hsc-faq details[open] summary::after {
  content: "–";
}

.hsc-faq details p {
  margin: 0 0 1.1rem;
  color: var(--muted);
}

@media (prefers-reduced-motion: reduce) {
  .hsc-button {
    transition: none;
  }
}

.hsc-article .hsc-kicker{display:inline-block;color:var(--brand);background:#edf1fb;padding:.3rem .7rem;margin-bottom:.75rem;font-size:.75rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.hsc-article .hsc-takeaways{background:#f5f7fc;border:1px solid var(--line);border-left:4px solid var(--brand);padding:1.5rem;margin:2rem 0 3rem}
.hsc-article .hsc-takeaways ul{padding-left:1.25rem}
.hsc-article .hsc-stats{list-style:none;margin:0 0 2rem;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:var(--line);border:1px solid var(--line)}
.hsc-article .hsc-stat{background:#fff;padding:1.1rem;display:flex;flex-direction:column;gap:.25rem}
.hsc-article .hsc-stat strong{font-size:1.8rem;color:var(--brand)}
.hsc-article .hsc-stat span{font-size:.92rem;color:var(--muted)}
.hsc-article .hsc-tableWrap{overflow-x:auto;margin:1.5rem 0;border:1px solid var(--line);border-radius:.5rem}
.hsc-article .hsc-tableWrap table{width:100%;min-width:36rem;border-collapse:collapse;line-height:1.5;font-size:.95rem}
.hsc-article .hsc-tableWrap th,.hsc-article .hsc-tableWrap td{padding:.85rem .9rem;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.hsc-article .hsc-tableWrap thead th{background:var(--brand-deep);color:#fff}
.hsc-article .hsc-callout{border-left:4px solid var(--saffron);background:#fff8e6;padding:1rem 1.25rem;margin:1.75rem 0}
.hsc-faq details{border-top:1px solid var(--line)}.hsc-faq details:last-child{border-bottom:1px solid var(--line)}
.hsc-faq summary{cursor:pointer;list-style:none;padding:1rem 2rem 1rem 0;position:relative}
.hsc-faq summary::-webkit-details-marker{display:none}.hsc-faq summary:after{content:'+';position:absolute;right:.25rem;top:.85rem;font-size:1.4rem;color:var(--brand)}
.hsc-faq details[open] summary:after{content:'−'}.hsc-faq summary h3{margin:0;color:var(--brand-deep);font-size:1.05rem}
.hsc-faq details p{margin:0 0 1.1rem;color:var(--muted)}
.hsc-authorBox{background:#f9fafb;border:1px solid #e5e7eb;border-radius:1rem;padding:1.5rem;margin-top:2rem;display:flex;gap:1.5rem;align-items:flex-start}
.hsc-authorBox img{width:6rem;height:6rem;object-fit:cover;border-radius:50%;margin:0}
@media(max-width:40rem){.hsc-article .hsc-stats{grid-template-columns:1fr}.hsc-authorBox{flex-direction:column}}
`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PATH },
  openGraph: {
    title: TITLE, description: DESCRIPTION, url: URL_PATH, type: "article", siteName: "Saasverse",
    images: [{ url: "/images/blogs/salesforce-flow.webp", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/blogs/salesforce-flow.webp"] },
};

const toc = [
  {
    "id": "what-is-flow",
    "label": "What is Salesforce Flow?"
  },
  {
    "id": "flow-types",
    "label": "What are the main types of flows in Salesforce?"
  },
  {
    "id": "before-after-save",
    "label": "Before-save or after-save: which record-triggered flow should you use?"
  },
  {
    "id": "build-a-flow",
    "label": "How do you build a record-triggered flow?"
  },
  {
    "id": "flow-vs-apex",
    "label": "Flow vs Apex vs validation rules: when to use which?"
  },
  {
    "id": "migrate-to-flow",
    "label": "What happened to Workflow Rules and Process Builder?"
  },
  {
    "id": "checklist",
    "label": "Salesforce Flow best practices checklist"
  },
  {
    "id": "conclusion",
    "label": "Conclusion"
  },
  {
    "id": "faq",
    "label": "FAQ"
  }
];

const faqs = [
  [
    "What is Salesforce Flow used for?",
    "Salesforce Flow is used to automate work without code. Common uses are setting field values when a record changes, creating follow-up tasks, sending emails, running nightly clean-up jobs and guiding users through forms with screen flows. Flows can start from record changes, schedules, buttons or platform events."
  ],
  [
    "What is the difference between Flow Builder and a flow?",
    "Flow Builder is the tool inside Salesforce Setup where you design automation. A flow is the automation you build with it. Each flow can have several versions, and you activate one version at a time. Admins build and edit flows in Flow Builder without writing code."
  ],
  [
    "What are the types of flows in Salesforce?",
    "The main types are screen flows, record-triggered flows, schedule-triggered flows, autolaunched flows with no trigger and platform event-triggered flows. They differ in what starts them and whether a user sees them. Salesforce also offers specialised types for Commerce, marketing and other products."
  ],
  [
    "What is the difference between a before-save and an after-save flow?",
    "A before-save flow updates fields on the triggering record before Salesforce saves it, so it is faster. An after-save flow runs after the save and can create or update related records, send emails and call actions. Salesforce Help recommends before-save updates for fields on the same record."
  ],
  [
    "Is Salesforce Flow replacing Process Builder and Workflow Rules?",
    "Yes. Salesforce has made Flow its main automation tool, and new automation should be built in Flow. The Migrate to Flow tool helps convert existing rules and processes, though Salesforce Help notes it supports only record-triggered processes. Some old automation has to be rebuilt by hand."
  ],
  [
    "When should you use Apex instead of Flow?",
    "Use Apex when the logic is complex, works on large data volumes, needs features Flow doesn't support, or becomes hard to read as a flow. Many teams combine both: a flow handles the business process and calls an invocable Apex action for the heavy part."
  ],
  [
    "Do flows count against Salesforce limits?",
    "Yes. Flows run inside the same transaction as the record save, so they share governor limits with Apex, such as queries and DML statements per transaction. Salesforce Help also sets flow limits, such as 50 versions per flow. Avoid queries and updates inside loops."
  ],
  [
    "How do you test a Salesforce flow?",
    "Build the flow in a sandbox and use the Debug button in Flow Builder to run it against test records and see each element's result. Then test the active flow with realistic records, including edge cases, before deploying it to production through your normal release process."
  ]
];

function DataTable({ caption, head, rows }: { caption: string; head: string[]; rows: string[][] }) {
  return <div className="hsc-tableWrap" role="region" aria-label={caption} tabIndex={0}>
    <table><caption className="hsc-srOnly">{caption}</caption>
      <thead><tr>{head.map((item) => <th key={item} scope="col">{item}</th>)}</tr></thead>
      <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}

export default function Page() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${URL_PATH}#article`, headline: "Salesforce Flow: What It Is, the Main Flow Types and How to Build Your First One", description: DESCRIPTION, image: ["https://www.saasverse.in/images/blogs/salesforce-flow.webp"], author: { "@type": "Person", name: "Poorvi Tailang", jobTitle: "Salesforce Developer", worksFor: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" } }, publisher: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" }, datePublished: "2026-12-11", dateModified: "2026-12-11", mainEntityOfPage: URL_PATH, keywords: "salesforce flow, flow builder, record-triggered flow, before-save flow, screen flow" },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.saasverse.in/" }, { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.saasverse.in/blogs" }, { "@type": "ListItem", position: 3, name: "Salesforce Flow", item: URL_PATH }] },
  ];

  return <div className={`hsc-page ${display.variable} ${text.variable}`}>
    <style dangerouslySetInnerHTML={{ __html: CSS }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <PageBanner image="/images/banner/banner002.webp" title="Salesforce Flow: Types, Examples and How to Build One" description="Understand Salesforce Flow types, before-save vs after-save automation, how to build a record-triggered flow and when to use Apex." />
    <div className="hsc-layout">
      <aside className="hsc-toc" aria-label="In this guide"><p className="hsc-tocTitle">In this guide</p><ol>{toc.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ol></aside>
      <article className="hsc-article">


<p className="hsc-kicker">
Automation
</p>


<h2>Salesforce Flow: What It Is, the Main Flow Types and How to Build Your First One</h2>




<p>Salesforce Flow is the tool Salesforce gives admins to automate work without writing code. You build flows in Flow Builder, and a flow can run when a record is created or updated, on a schedule, when a user clicks a button, or when a platform event arrives. Flow is now the main way to automate Salesforce, replacing Workflow Rules and Process Builder.</p>


<p>Most orgs don't lack automation. They have too much of it, built by different people at different times, and nobody is sure which flow changed the field that just broke a report. This guide explains what Salesforce Flow is, the flow types you will actually use, how to choose between before-save and after-save flows, how to build one step by step, and the habits that keep flows easy to maintain.</p>




<div className="hsc-takeaways"><p className="hsc-takeawayTitle">Key takeaways (checked 11 Dec 2026)</p><ul>
<li>Salesforce Help: with Flow Builder you can build simple or complex automations, forms and guided experiences with no code, and launch flows from buttons, record triggers or schedules.</li>
<li>Salesforce Help: a before-save record-triggered flow can update a record "10 times faster" than a record-change process, and Salesforce recommends before-save updates for fields on the record that started the flow.</li>
<li>Apex Developer Guide (Winter '27): before-save flows run at step 3 of the save order, before Apex before triggers; after-save flows run at step 14, after after triggers.</li>
<li>Salesforce Help: the Migrate to Flow tool supports only record-triggered processes, so some old automation still has to be rebuilt by hand.</li>
</ul></div>


<div className="hsc-stats">
<div className="hsc-stat">
<strong>10x</strong><span>faster field updates with a before-save flow than with a record-change process (Salesforce Help)</span>
</div>
<div className="hsc-stat">
<strong>Step 3</strong><span>where before-save flows run in the save order, ahead of Apex before triggers (Apex Developer Guide)</span>
</div>
<div className="hsc-stat">
<strong>50</strong><span>versions allowed per flow (Salesforce Help, Flow Limits)</span>
</div>
</div>


<p className="hsc-kicker">
The Basics
</p>


<h2 id="what-is-flow">What Is Salesforce Flow?</h2>


<p>Salesforce Flow is a point-and-click automation tool. You design the logic in Flow Builder by dragging elements onto a canvas: get records, make a decision, update a field, send an email, show a screen. Salesforce runs that logic when the flow's trigger fires.</p>


<p>The <a href="https://help.salesforce.com/s/articleView?id=platform.flow.htm&amp;type=5" rel="nofollow noopener" target="_blank">Salesforce Help guide to automating tasks with flows</a> describes Flow Builder as a way to build "simple or complex automations, forms, and guided experiences with no code." In practice, flows do three jobs:</p>


<ul>
<li><strong>Update data in the background.</strong> Set a field, create a related record, close old tasks.</li>
<li><strong>Guide users through a process.</strong> A screen flow walks a support agent or sales rep through steps, one screen at a time.</li>
<li><strong>Connect to other actions.</strong> Flows can call Apex, send emails, post to Slack or call an external service through an action.</li>
</ul>


<p>Each flow has versions. You edit a new version, test it, then activate it, and only one version of a flow is active at a time.</p>


<p className="hsc-kicker">
Flow Types
</p>


<h2 id="flow-types">What Are the Main Types of Flows in Salesforce?</h2>


<p>Five flow types cover most business needs: screen flows, record-triggered flows, schedule-triggered flows, autolaunched flows and platform event-triggered flows. The difference is what starts the flow and whether a person interacts with it.</p>


<div className="hsc-tableWrap"><table>
<thead>
<tr className="header">
<th>Flow type</th>
<th>What starts it</th>
<th>User sees it?</th>
<th>Typical use</th>
</tr>
</thead>
<tbody>
<tr className="odd">
<td>Screen flow</td>
<td>A button, a Lightning page, a utility bar or an Experience site</td>
<td>Yes</td>
<td>Guided intake forms, call scripts, case wizards</td>
</tr>
<tr className="even">
<td>Record-triggered flow</td>
<td>A record is created or updated</td>
<td>No</td>
<td>Set fields, create follow-up tasks, notify an owner</td>
</tr>
<tr className="odd">
<td>Schedule-triggered flow</td>
<td>A set time and frequency</td>
<td>No</td>
<td>Nightly clean-up, renewal reminders, overdue checks</td>
</tr>
<tr className="even">
<td>Autolaunched flow (no trigger)</td>
<td>Apex, another flow (as a subflow), REST API or a custom button</td>
<td>No</td>
<td>Reusable logic you call from many places</td>
</tr>
<tr className="odd">
<td>Platform event-triggered flow</td>
<td>A platform event message</td>
<td>No</td>
<td>Reacting to events from other systems</td>
</tr>
</tbody>
</table></div>


<p>Salesforce lists many more specialised types, such as checkout flows for Commerce and marketing flows, but the five above are the ones most admins build and maintain. If you are new to Flow, start with record-triggered flows, because they replace most old Workflow Rules and processes.</p>


<p className="hsc-kicker">
Before or After Save
</p>


<h2 id="before-after-save">Before-Save or After-Save: Which Record-Triggered Flow Should You Use?</h2>


<p>Use a before-save flow when you only need to update fields on the record that triggered the flow. Use an after-save flow when you need to create or update other records, send emails or call actions. Before-save is faster; after-save can do more.</p>


<p>The <a href="https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_record.htm&amp;type=5" rel="nofollow noopener" target="_blank">Salesforce Help page on before-save record-triggered flows</a> says a record-triggered flow can update a record 10 times faster than a record-change process, and recommends before-save updates "to update fields on new or changed records." The speed comes from timing: the flow changes the record before Salesforce saves it, so no second save is needed.</p>


<p>Timing also decides what runs first. The <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_order_of_execution.htm" rel="nofollow noopener" target="_blank">Apex Developer Guide's order of execution</a> (Winter '27) places these steps in this order:</p>


<ol type="1">
<li>Step 3: record-triggered flows set to run before the record is saved</li>
<li>Step 4: Apex before triggers</li>
<li>Step 8: Apex after triggers</li>
<li>Step 13: Process Builder processes and flows started by workflow rules, in no guaranteed order</li>
<li>Step 14: record-triggered flows set to run after the record is saved</li>
<li>Step 19: the changes are committed to the database</li>
<li>After commit: asynchronous paths in record-triggered flows</li>
</ol>


<p>This matters when a flow and a trigger touch the same field. If a before trigger sets a value, a before-save flow on the same object has already run, so the trigger wins. Knowing the order saves hours of "why did my field change back?" debugging.</p>


<p className="hsc-kicker">
How To
</p>


<h2 id="build-a-flow">How Do You Build a Record-Triggered Flow?</h2>


<p>Open Flow Builder, choose Record-Triggered Flow, pick the object and the trigger condition, choose before-save or after-save, add your elements, then debug and activate. Build and test it in a sandbox first.</p>


<p>Here is an example. When a case is created with priority High, set a follow-up date (before-save) and create a task for the case owner (after-save).</p>


<ol type="1">
<li><strong>Start in a sandbox.</strong> Never build a new flow straight in production.</li>
<li><strong>Create the flow.</strong> In Setup, open Flows, click New Flow and choose Record-Triggered Flow.</li>
<li><strong>Set the trigger.</strong> Object: Case. Trigger: when a record is created. Add an entry condition: Priority equals High.</li>
<li><strong>Choose the timing.</strong> For the follow-up date, select "Fast Field Updates" (before-save).</li>
<li><strong>Add an Assignment or Update Records element</strong> that sets the follow-up date field on the triggering case.</li>
<li><strong>Save and debug.</strong> Use Debug to run the flow against a test case and check each element's result.</li>
<li><strong>Build the after-save part.</strong> Create a second flow on the same trigger, set to "Actions and Related Records" (after-save), with a Create Records element for the task.</li>
<li><strong>Name and describe both flows clearly</strong>, for example "Case: High priority follow-up (before-save)".</li>
<li><strong>Activate and test again</strong>, then move both flows to production through your normal release process.</li>
</ol>


<div className="hsc-callout">
<p><strong>Too many flows and not sure which one is firing?</strong> Saasverse can audit your automation, merge overlapping flows and document what each one does. If you need ongoing help, you can <a href="https://www.saasverse.in/hire-salesforce-admin">hire a Salesforce admin</a> from our team. We sign an NDA before we access your org and reply within 24 hours.</p>
</div>


<p className="hsc-kicker">
Choosing a Tool
</p>


<h2 id="flow-vs-apex">Flow vs Apex vs Validation Rules: When to Use Which?</h2>


<p>Use validation rules to block bad data, Flow for most automation, and Apex when logic is too complex, too heavy for the data volume, or needs features Flow doesn't offer. Most orgs need all three, each for its own job.</p>


<div className="hsc-tableWrap"><table>
<thead>
<tr className="header">
<th>Need</th>
<th>Validation rule</th>
<th>Flow</th>
<th>Apex</th>
</tr>
</thead>
<tbody>
<tr className="odd">
<td>Stop a record saving with an error</td>
<td>Best fit</td>
<td>Possible, harder to maintain</td>
<td>Possible</td>
</tr>
<tr className="even">
<td>Set fields on the same record</td>
<td>No</td>
<td>Best fit (before-save)</td>
<td>Possible</td>
</tr>
<tr className="odd">
<td>Create or update related records</td>
<td>No</td>
<td>Best fit (after-save)</td>
<td>Yes</td>
</tr>
<tr className="even">
<td>Guide a user through screens</td>
<td>No</td>
<td>Best fit (screen flow)</td>
<td>Needs a custom component</td>
</tr>
<tr className="odd">
<td>Complex logic, large data volumes, callout chains</td>
<td>No</td>
<td>Gets slow and hard to read</td>
<td>Best fit</td>
</tr>
<tr className="even">
<td>Who can maintain it</td>
<td>Admin</td>
<td>Admin</td>
<td>Developer</td>
</tr>
</tbody>
</table></div>


<p>If your goal is only to stop users saving incomplete records, a validation rule is simpler than a flow. Our guide to <a href="https://www.saasverse.in/blogs/salesforce-validation-rules">Salesforce validation rules with 8 examples</a> shows how to write them. When a flow grows past a few dozen elements, or loops over thousands of records, that is usually the point to move the logic to Apex.</p>


<p className="hsc-kicker">
Migration
</p>


<h2 id="migrate-to-flow">What Happened to Workflow Rules and Process Builder?</h2>


<p>Salesforce has moved its automation to Flow, and new automation should be built in Flow, not in Workflow Rules or Process Builder. Salesforce provides a Migrate to Flow tool, but it doesn't convert everything.</p>


<p>According to the <a href="https://help.salesforce.com/s/articleView?id=platform.migrate_to_flow_tool_considerations.htm&amp;type=5" rel="nofollow noopener" target="_blank">Salesforce Help considerations for the Migrate to Flow tool</a>, the tool "supports only record-triggered processes", and some features are unsupported but can be converted by hand. Old rules and processes that are still active keep running at step 13 of the save order, which is one more reason to move them: as long as old and new automation both exist, it is hard to tell which one changed a record.</p>


<p>A safe migration looks like this:</p>


<ul>
<li>List every active workflow rule and process, with the object and what it does.</li>
<li>Merge rules on the same object into one flow per object and timing where it makes sense.</li>
<li>Rebuild and test in a sandbox. If you need to set one up, our guide to <a href="https://www.saasverse.in/blogs/salesforce-sandbox">Salesforce sandbox types</a> explains which one to use.</li>
<li>Deactivate the old rule only after the new flow is active and tested in production.</li>
</ul>


<p className="hsc-kicker">
Checklist
</p>


<h2 id="checklist">Salesforce Flow Best Practices Checklist</h2>


<p>Use this list before you activate any flow in production.</p>


<ul className="hsc-checklist">
<li>
The flow has a clear name and description that say the object, trigger and timing
</li>
<li>
It was built and debugged in a sandbox, not in production
</li>
<li>
Entry conditions stop it from running on every save
</li>
<li>
Field updates on the triggering record use before-save, not an extra Update Records on after-save
</li>
<li>
No Get Records or Update Records element sits inside a loop
</li>
<li>
A fault path sends an error email or log entry to someone who will read it
</li>
<li>
Old workflow rules or processes doing the same job are listed for deactivation
</li>
<li>
The release note says which version is active and who owns the flow
</li>
</ul>


<p className="hsc-kicker">
Why Saasverse
</p>


<h2 id="why-saasverse">Why Saasverse for Salesforce Automation?</h2>


<ul>
<li>Salesforce Partner with Navigator Expert status</li>
<li>50+ certified people across admin, developer, consultant and architect roles</li>
<li>120+ projects for 41 clients in 19 countries</li>
<li>ISO 27001 and Cyber Essentials Plus certified</li>
<li>Offices in Jaipur and Boston, rated 5.0 on Clutch</li>
</ul>


<p>When an automation needs code, our <a href="https://www.saasverse.in/salesforce-custom-development-services">Salesforce custom development services</a> cover Apex, tests and invocable actions that your flows can call.</p>


<h2 id="conclusion">Conclusion: Build Flows You Can Still Read Next Year</h2>


<p>Salesforce Flow can handle most of the automation a Salesforce org needs, from simple field updates to guided screens. Pick the right flow type, use before-save flows for fields on the same record, keep after-save flows for related records and actions, build in a sandbox, and give every flow a clear name and a fault path. Move old Workflow Rules and processes into Flow so one tool owns each job. If your automation has grown hard to follow, <a href="https://www.saasverse.in/contact-us">talk to Saasverse about your Salesforce automation</a>. We reply within 24 hours.</p>


<section id="faq"><h2>Frequently Asked Questions</h2><div className="hsc-faq">{faqs.map(([question, answer]) => <details key={question}><summary><h3>{question}</h3></summary><p>{answer}</p></details>)}</div></section>

<div className="hsc-authorBox" id="author">
{/* <img alt="Poorvi Tailang, Salesforce Developer at Saasverse" height="96" loading="lazy" src="/images/blogs/poorvi-tailang-salesforce-developer.webp" width="96" /> */}
<div>
<p className="hsc-authorLabel">
About the author
</p>
<p className="hsc-authorName">
<strong>Poorvi Tailang</strong>
</p>
<p className="hsc-authorRole">
Salesforce Developer, Saasverse
</p>
<p>
Poorvi is a Salesforce Developer who builds CRM solutions, enterprise integrations and custom applications. She works with newer Salesforce technology such as Agentforce and Einstein AI, and writes about platform updates and development practice.
</p>
<p>

</p>
</div>
</div>


      </article>
    </div>
    <BlogSlider />
    <CTASection />
  </div>;
}
