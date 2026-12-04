import type { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import PageBanner from "@/app/components/PageBanner";
import CTASection from "@/app/components/Home/CTASection";
import BlogSlider from "@/app/components/BlogSlider";

const display = Bricolage_Grotesque({ variable: "--font-display", display: "swap", subsets: ["latin"] });
const text = Newsreader({ variable: "--font-text", display: "swap", subsets: ["latin"] });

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
.hsc-toc ol {
  list-style-type: decimal;
  padding-left: 1.5rem;
}

.hsc-toc li {
  display: list-item;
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
`;
const URL_PATH = "https://www.saasverse.in/blogs/salesforce-field-history-tracking";
const TITLE = "Salesforce Field History Tracking: Setup, Limits and Tips";
const DESCRIPTION = "Salesforce field history tracking explained: how to turn it on, the 20 field limit, what it can't track, and when you need Field Audit Trail instead.";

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
    images: [{
      url: "/images/blogs/salesforce-field-history-tracking.webp",
      width: 1200,
      height: 630,
      alt: TITLE,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/blogs/salesforce-field-history-tracking.webp"],
  },
};

const toc = [
  { id: "what-is", label: "What is field history tracking in Salesforce?" },
  { id: "turn-on", label: "How do you turn on field history tracking?" },
  { id: "limits", label: "What are the field history tracking limits?" },
  { id: "see-history", label: "How do you see field history in Salesforce?" },
  { id: "comparison", label: "Field history tracking vs Field Audit Trail vs Setup Audit Trail" },
  { id: "which-fields", label: "Which fields should you track?" },
  { id: "why-saasverse", label: "Why Saasverse?" },
  { id: "conclusion", label: "Conclusion" },
  { id: "faq", label: "Frequently asked questions" },
];

const faqs: [string, string][] = [
  ["What is field history tracking in Salesforce?", "Field history tracking is a standard Salesforce feature that records changes to selected fields on an object. Each entry shows who made the change, when, and the old and new values. You turn it on per object, choose up to 20 fields, and view the results in the History related list, history reports or through SOQL."],
  ["How many fields can you track in Salesforce field history?", "You can track a combination of up to 20 standard and custom fields per object. For accounts, business account and person account fields share the same 20. If you need more, Field Audit Trail raises the limit, and Salesforce Help currently lists up to 200 tracked fields per object with Field Audit Trail licences."],
  ["How long does Salesforce keep field history?", "By default, Salesforce archives field history after 18 months in production and after one month in sandboxes, and standard retention is listed as 18 to 24 months. With Field Audit Trail, you set a retention policy and archived history stays in the FieldHistoryArchive big object until you delete it."],
  ["Does field history tracking show changes made before it was turned on?", "No. Salesforce tracks history from the date and time you enable tracking for a field. Changes made earlier are not recorded and can't be recovered from history. That is why it is worth turning on tracking for key fields early, before a dispute or audit question comes up, rather than after."],
  ["Which fields can't be tracked in Salesforce?", "Formula, roll-up summary and auto-number fields can't be tracked, and neither can Created By or Last Modified By. Multi-select picklists and large text fields can be tracked with \"Track changes only\", which shows who changed the field and when but not the old and new values."],
  ["What is the difference between Field Audit Trail and field history tracking?", "Field history tracking is included with Salesforce, covers up to 20 fields per object and archives data after about 18 months. Field Audit Trail is part of Salesforce Shield or sold separately, tracks more fields, and keeps history until you delete it under a retention policy you define with Metadata API."],
  ["What is Setup Audit Trail in Salesforce?", "Setup Audit Trail logs configuration changes made in Setup, such as new fields, permission changes and flow updates. The screen shows the 20 most recent changes, and you can download the full history for the past 180 days. Records older than 180 days are deleted, so download the file regularly if you need more."],
  ["How do I report on field history in Salesforce?", "Create a report using the object's history report type, which is available once tracking is on. Filter by field, date and user, for example close date changes on open opportunities this quarter. For bulk checks, query the history object, such as OpportunityFieldHistory or AccountHistory, with SOQL or Data Loader."],
];

function DataTable({ caption, head, rows }: { caption: string; head: string[]; rows: string[][] }) {
  return (
    <div className="hsc-tableWrap" role="region" aria-label={caption} tabIndex={0}>
      <table>
        <caption className="hsc-srOnly">{caption}</caption>
        <thead><tr>{head.map((item) => <th key={item} scope="col">{item}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => j === 0
                ? <th key={j} scope="row">{cell}</th>
                : <td key={j}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Salesforce Field History Tracking: How to Set It Up, Its Limits and When You Need Field Audit Trail",
      description: DESCRIPTION,
      mainEntityOfPage: { "@type": "WebPage", "@id": URL_PATH },
      image: ["https://www.saasverse.in/images/blogs/salesforce-field-history-tracking.webp"],
      author: {
        "@type": "Person",
        name: "Poorvi Tailang",
        jobTitle: "Salesforce Developer",
        worksFor: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" },
      },
      publisher: {
        "@type": "Organization",
        name: "Saasverse",
        url: "https://www.saasverse.in",
      },
      datePublished: "2026-12-04",
      dateModified: "2026-12-04",
      inLanguage: "en-US",
      keywords: "salesforce field history tracking, field audit trail, setup audit trail, salesforce audit history",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.saasverse.in/" },
        { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.saasverse.in/blogs" },
        { "@type": "ListItem", position: 3, name: "Salesforce Field History Tracking", item: URL_PATH },
      ],
    },
  ];

  return (
    <div className={`hsc-page ${display.variable} ${text.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBanner
        image="/images/banner/banner002.webp"
        title="Salesforce Field History Tracking: Setup, Limits and Tips"
        description="Learn how to enable Salesforce field history tracking, understand its limits, and decide when Field Audit Trail is the better fit."
      />

      <div className="hsc-layout">
        <aside className="hsc-toc" aria-label="In this guide">
          <p className="hsc-tocTitle">In this guide</p>
          <ol>
            {toc.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}
          </ol>
        </aside>

        <article className="hsc-article">
          <p className="text-base leading-7 text-gray-600 mb-6">
            Salesforce field history tracking records who changed a field, when, and the old and new values. You can track up to 20 standard and custom fields per object, and tracking starts only from the moment you switch it on. If you need more fields or must keep history for years, you need Field Audit Trail, which is part of Salesforce Shield or sold as its own licence.
          </p>
          <p>
            Someone changes an opportunity's close date three times in a week. A case moves from "Escalated" back to "New" and nobody knows why. An account owner changes and the old rep says they were never told. In each case the first question is the same: who changed this, and when? Salesforce field history tracking answers that question, but only if you set it up before the change happens. This guide covers how to turn it on, the limits that catch admins out, how to report on it, and how it differs from Field Audit Trail and Setup Audit Trail.
          </p>

          <div className="hsc-takeaways">
            <h2>Key Takeaways</h2>
            <p className="text-sm text-gray-500">Checked 4 December 2026</p>
            <ul>
              <li>Salesforce Help: you can track a combination of up to 20 standard and custom fields per object, and for accounts that limit covers business and person account fields together.</li>
              <li>Salesforce Help: history is tracked from the date and time you turn tracking on. Earlier changes are not recorded.</li>
              <li>Salesforce Help: formula, roll-up summary and auto-number fields can't be tracked. Multi-select picklists and large text fields record that a change happened, without the old and new values.</li>
              <li>Salesforce Help: Field Audit Trail keeps field history until you delete it and is available in Enterprise, Performance and Unlimited editions with Shield or Field Audit Trail licences.</li>
            </ul>
          </div>

          <ul className="hsc-stats">
            <li><strong>20 fields</strong><span>per object with standard field history tracking (Salesforce Help)</span></li>
            <li><strong>18 months</strong><span>when Salesforce archives field history in production by default (Salesforce Help)</span></li>
            <li><strong>180 days</strong><span>of setup changes kept by Setup Audit Trail (Salesforce Help)</span></li>
          </ul>

          <section id="what-is">
            <span className="hsc-kicker">The Basics</span>
            <h2>What Is Field History Tracking in Salesforce?</h2>
            <p>Field history tracking is a built-in Salesforce feature that logs changes to the fields you choose on an object. Each entry shows the date, the user, the field, and the original and new values.</p>
            <p>You switch it on per object and then pick the fields. It works on most standard objects, such as accounts, contacts, leads, opportunities and cases, and on custom objects. The history appears in a History related list on the record and in history report types, and developers can query it through objects such as AccountHistory.</p>
            <p>Two details matter more than most people expect. First, Salesforce Help on <a href="https://help.salesforce.com/s/articleView?id=sf.tracking_field_history.htm&amp;language=en_US&amp;type=5" target="_blank" rel="nofollow noopener">tracking object field history</a> says history is tracked from the date and time you turn tracking on. There is no backfill, so if you enable it after a dispute, the dispute stays unanswered. Second, when a record is created, Salesforce logs a single creation entry with the user and time. Values entered while creating the record are not logged as separate field changes.</p>
          </section>

          <section id="turn-on">
            <span className="hsc-kicker">How To</span>
            <h2>How Do You Turn On Field History Tracking?</h2>
            <p>In Setup, open Object Manager, pick the object, go to Fields &amp; Relationships and click Set History Tracking. Enable history for the object, tick the fields you want, save, and add the History related list to the page layout.</p>
            <ol className="hsc-plainList">
              <li><strong>Open Setup</strong> and go to Object Manager. Select the object, for example Opportunity.</li>
              <li><strong>Go to Fields &amp; Relationships</strong> and click <strong>Set History Tracking</strong>. In newer orgs you can also search "Field History Tracking" in Quick Find and click View next to the object.</li>
              <li><strong>Tick "Enable [Object] History".</strong> For a custom object, first check that Track Field History is switched on in the object's details.</li>
              <li><strong>Select up to 20 fields.</strong> For multi-select picklists and long text fields, choose "Track changes only".</li>
              <li><strong>Click Save.</strong> Tracking starts now, not retroactively.</li>
              <li><strong>Add the History related list</strong> to each page layout or Lightning record page where users need it.</li>
              <li><strong>Test it.</strong> Change a tracked field on a sandbox record and check that the entry appears with the right old and new values.</li>
            </ol>
            <p>Turn tracking on in a sandbox first and deploy it with your other changes. Our guide to <Link href="/blogs/salesforce-data-loader">Salesforce Data Loader</Link> is worth reading before any bulk update, because every tracked field you change in a big import creates a history row for each record.</p>
          </section>

          <section id="limits">
            <span className="hsc-kicker">Limits</span>
            <h2>What Are the Field History Tracking Limits?</h2>
            <p>The main limits are 20 tracked fields per object, no tracking on formula, roll-up summary or auto-number fields, value-free entries for long text and multi-select picklists, and archiving of history after 18 months in production by default.</p>
            <DataTable
              caption="Salesforce field history tracking limits"
              head={["Limit", "What it means in practice", "Source"]}
              rows={[
                ["Up to 20 fields per object", "Pick fields that drive money, ownership or status. Accounts share the 20 between business and person accounts.", "Salesforce Help"],
                ["Formula, roll-up summary, auto-number fields", "Can't be tracked. Track the input fields the formula uses instead.", "Salesforce Help"],
                ["Created By and Last Modified By", "Can't be tracked. The history entry already shows who made each change.", "Salesforce Help"],
                ["Multi-select picklists and large text fields", "Track changes only: you see who changed it and when, not the values.", "Salesforce Help"],
                ["No backfill", "History starts from the moment you enable it.", "Salesforce Help"],
                ["Retention", "Salesforce archives field history after 18 months in production and after one month in sandboxes by default. Standard retention is listed as 18 to 24 months.", "Salesforce Help (Field Audit Trail)"],
                ["Apex references", "If Apex references one of an object's fields, you can't turn off history tracking for that object.", "Salesforce Help"],
              ]}
            />
            <p>The 20 field limit is the one that bites. Most orgs fill it within a year and then someone asks to track "just one more field". Keep a short list of who asked for each tracked field and why, so you can swap fields with a clear conscience.</p>
            <aside className="hsc-callout">
              <p><strong>Not sure your org is tracking the right fields?</strong> Our <Link href="/hire-salesforce-admin">Salesforce admin</Link> team can review history tracking, audit settings and access on your key objects, and set up reports your managers will actually read. We sign an NDA before we look at your org.</p>
            </aside>
          </section>

          <section id="see-history">
            <span className="hsc-kicker">Reporting</span>
            <h2>How Do You See Field History in Salesforce?</h2>
            <p>Open the record and look at its History related list, or build a report from the object's history report type. For larger checks, query the history object, such as OpportunityFieldHistory or AccountHistory, with SOQL or Data Loader.</p>
            <p>The related list is fine for one record. For anything wider, such as "which opportunities had their close date pushed more than twice this quarter", use a report. History report types are available for objects with tracking turned on, and the Trailhead project on enabling account field history tracking notes that changes can be viewed on the History related list or through History reports.</p>
            <p>Three reports we set up for most clients:</p>
            <ol className="hsc-plainList">
              <li>Close date and amount changes on open opportunities in the current quarter, grouped by owner.</li>
              <li>Owner changes on accounts in the last 30 days, so nothing gets reassigned quietly.</li>
              <li>Status changes on cases that moved backwards, for example from "Escalated" to "New".</li>
            </ol>
            <p>Keep users' access in mind. History shows old values, so someone who can't see a field shouldn't be able to read its history either. Our post on <Link href="/blogs/salesforce-permission-sets">Salesforce permission sets</Link> explains how to grant this kind of access by role without editing profiles.</p>
          </section>

          <section id="comparison">
            <span className="hsc-kicker">Comparison</span>
            <h2>Field History Tracking vs Field Audit Trail vs Setup Audit Trail</h2>
            <p>Field history tracking logs record data changes on up to 20 fields per object. Field Audit Trail is a paid add-on that tracks more fields and keeps history until you delete it. Setup Audit Trail is a different feature that logs configuration changes in Setup, not record data.</p>
            <DataTable
              caption="Comparison of Field History Tracking, Field Audit Trail and Setup Audit Trail"
              head={["", "Field history tracking", "Field Audit Trail", "Setup Audit Trail"]}
              rows={[
                ["What it logs", "Changes to field values on records", "Changes to field values on records, archived", "Changes admins make in Setup"],
                ["Fields per object", "Up to 20", "Up to 200 (Salesforce Help)", "Not applicable"],
                ["How long it keeps data", "Archived after 18 months by default", "Until you delete it, under a retention policy you set", "180 days, then deleted"],
                ["Cost", "Included", "Shield or Field Audit Trail licence", "Included"],
                ["Where you see it", "History related list, reports, SOQL", "FieldHistoryArchive big object (query)", "Setup > View Setup Audit Trail, CSV download"],
              ]}
            />
            <p>According to Salesforce Help on <a href="https://help.salesforce.com/s/articleView?id=xcloud.field_audit_trail.htm&amp;language=en_US&amp;type=5" target="_blank" rel="nofollow noopener">Field Audit Trail</a>, you define a field history retention policy with Metadata API, archived history is kept in the FieldHistoryArchive big object, and it stays there even if the parent record is deleted. Field history and Field Audit Trail data don't count against your data storage limits, which matters if you have read our guide on <Link href="/blogs/salesforce-storage-limits">Salesforce storage limits</Link>.</p>
            <p>Setup Audit Trail answers a different question: who changed the configuration? Salesforce Help on <a href="https://help.salesforce.com/s/articleView?id=xcloud.admin_monitorsetup.htm&amp;type=5" target="_blank" rel="nofollow noopener">monitoring setup changes with Setup Audit Trail</a> says the screen shows the 20 most recent setup changes, you can download the full history for the past 180 days, and records older than 180 days are deleted. If you need setup history for longer, download the file every month and store it somewhere safe.</p>
          </section>

          <section id="which-fields">
            <span className="hsc-kicker">Planning</span>
            <h2>Which Fields Should You Track?</h2>
            <p>Track fields that change money, ownership, status or dates people are measured on, and fields an auditor or customer might ask about. Skip fields that change on every save or that a formula already derives.</p>
            <p>A good starting list for most orgs:</p>
            <ol className="hsc-checklist">
              <li>Opportunity: Stage, Amount, Close Date, Owner, Forecast Category</li>
              <li>Account: Owner, Type, Rating or tier, Billing Country</li>
              <li>Case: Status, Priority, Owner, Escalated flag</li>
              <li>Lead: Status, Owner, Lead Source</li>
              <li>Contact: Email, Phone, Mailing Country, Owner</li>
              <li>Custom objects: any status, approval or amount field that drives a process</li>
              <li>A note for each tracked field: who asked for it and why</li>
              <li>A quarterly check: drop fields nobody reports on and add the ones people keep asking about</li>
            </ol>
            <p>If you work in a regulated industry, or customers ask you to prove who changed their data, decide early whether 18 months of history is enough. If it isn't, plan for Field Audit Trail and a retention policy before the first records get archived.</p>
          </section>

          <section id="why-saasverse">
            <span className="hsc-kicker">Why Saasverse</span>
            <h2>Why Saasverse for Salesforce Audit and Data Setup?</h2>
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
            <h2>Conclusion: Turn It On Before You Need It</h2>
            <p>Salesforce field history tracking is free, quick to set up and only useful if it was running before the question came up. Enable it on your key objects, choose your 20 fields with care, add the History related list and build two or three reports managers will use. Remember that it can't track formula fields, gives no values for long text, and archives history after 18 months. If you need more fields or longer retention, look at Field Audit Trail, and download Setup Audit Trail regularly for configuration changes. If you would rather have someone own this with your team, our <Link href="/salesforce-managed-services">Salesforce managed services</Link> cover audit settings, access and monthly org checks. <Link href="/contact-us">Talk to Saasverse about your Salesforce audit setup</Link>. We reply within 24 hours.</p>
            <div className="hsc-cta">
              <h3 className="text-xl md:text-2xl font-bold mb-3">Need Help With Salesforce Field History Tracking?</h3>
              <p className="text-gray-200">Talk to our Salesforce team about audit settings, field history tracking and data visibility.</p>
              <Link href="/contact-us" className="hsc-button">Book a Free Consultation</Link>
            </div>
          </section>

          <section id="faq">
            <h2>Frequently Asked Questions</h2>
            <div className="hsc-faq">
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary><h3>{question}</h3></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="py-12 md:py-16" id="author">
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
              <div className="text-center md:text-left">
                <span className="text-sm font-semibold uppercase tracking-wider text-blue-700">About the Author</span>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2 mb-3">Poorvi Tailang</h2>
                <p className="text-gray-600 text-base leading-7">Poorvi is a Salesforce Developer who builds CRM solutions, enterprise integrations and custom applications. She works with newer Salesforce technology such as Agentforce and Einstein AI, and writes about platform updates and development practice.</p>
              </div>
            </div>
          </section>
        </article>
      </div>
      <BlogSlider />
      <CTASection />
    </div>
  );
}
