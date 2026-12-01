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


const URL_PATH = "https://www.saasverse.in/blogs/salesforce-duplicate-management";
const TITLE = "Salesforce Duplicate Management: How to Stop Duplicates";
const DESCRIPTION = "Salesforce duplicate management explained: how matching rules and duplicate rules work, how to find and merge duplicates, and how to stop new ones.";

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
      url: "/images/blogs/salesforce-duplicate-management.webp",
      width: 1200,
      height: 630,
      alt: "Salesforce Duplicate Management: How to Stop Duplicates",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/blogs/salesforce-duplicate-management.webp"],
  },
};

const toc = [
  { id: "what-is", label: "What is Salesforce duplicate management?" },
  { id: "matching-vs-duplicate-rules", label: "How do matching rules and duplicate rules work together?" },
  { id: "default-rules", label: "Are Salesforce duplicate rules turned on by default?" },
  { id: "find-duplicates", label: "How do you find duplicate records in Salesforce?" },
  { id: "clean-up", label: "How do you clean up duplicates you already have?" },
  { id: "why-duplicates-get-through", label: "Why do duplicates still get through?" },
  { id: "tools", label: "Do you need a duplicate management tool from AppExchange?" },
  { id: "why-saasverse", label: "Why Saasverse?" },
  { id: "conclusion", label: "Conclusion" },
  { id: "faq", label: "Frequently asked questions" },
];

const faqs: [string, string][] = [
  ["What is duplicate management in Salesforce?", "Duplicate management is Salesforce's built-in way to detect, report and merge duplicate records. Matching rules compare fields such as name, email and phone, and duplicate rules decide whether to allow the save with an alert, block it or log it for a report. It is included in Essentials, Professional, Enterprise, Performance, Unlimited and Developer editions."],
  ["Are duplicate rules active by default in Salesforce?", "Salesforce provides standard duplicate rules for accounts, contacts, leads and person accounts, and the standard account rule is activated by default. Person account rules must be activated after person accounts are turned on, and orgs created in Winter '15 or earlier activate standard rules by hand. Check Setup, Duplicate Rules, to see what is active."],
  ["What is the difference between a matching rule and a duplicate rule?", "A matching rule defines how two records are compared, field by field, using exact or fuzzy methods. A duplicate rule defines what happens when that matching rule finds a possible match: allow the save with an alert, block it, and optionally report it. Each duplicate rule can use up to three matching rules."],
  ["How do I find duplicate accounts in Salesforce?", "Turn on the Report option in your account duplicate rule, then build a custom report type with Accounts as the primary object and Duplicate Record Items as the related object. On Performance and Unlimited editions, run a duplicate job to find older duplicates. On other editions, export accounts and sort by website, phone or name."],
  ["How do I merge duplicate contacts in Salesforce?", "Open one of the contacts, use the duplicates panel or the Merge Contacts option, select the records, choose which values to keep for each field and confirm. Before merging, export the records with their IDs and check whether any integration stores the Salesforce ID, because the merged record keeps only one ID."],
  ["Why didn't my duplicate rule fire?", "Duplicate rules don't run on Quick Create, manual merges, undeleted records, Lightning Sync or Einstein Activity Capture, or lead conversion without Apex Lead Convert. They also skip edits that don't touch fields in the matching rule, and may fail when the user can't see a matched field. Records saved together aren't compared with each other."],
  ["Do I need an AppExchange app for deduplication?", "Not always. Native matching and duplicate rules handle prevention for most orgs. Consider an app when you have tens of thousands of existing duplicates, need scheduled bulk merges, need to merge custom object records, or want duplicate jobs on an edition that doesn't include them. Test any app in a sandbox first."],
  ["Does Data Loader check for duplicates?", "Data Loader has no duplicate matching of its own. It creates whatever is in the file unless you upsert on an External ID, or your duplicate rules stop the rows. Rows in the same batch aren't compared with each other, so clean the CSV first and run a small test load."],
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
      headline: "Salesforce Duplicate Management: How to Find, Merge and Prevent Duplicates",
      description: DESCRIPTION,
      mainEntityOfPage: { "@type": "WebPage", "@id": URL_PATH },
      image: ["https://www.saasverse.in/images/blogs/salesforce-duplicate-management.webp"],
      author: {
        "@type": "Person",
        name: "Poorvi Tailang",
        jobTitle: "Salesforce Developer",
        worksFor: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" },
      },
      publisher: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" },
      datePublished: "2026-12-01",
      dateModified: "2026-12-01",
      inLanguage: "en-US",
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
        { "@type": "ListItem", position: 3, name: "Salesforce Duplicate Management: How to Find, Merge and Prevent Duplicates", item: URL_PATH },
      ],
    },
  ];

  return (
    <div className={`hsc-page ${display.variable} ${text.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBanner
        image="/images/banner/banner002.webp"
        title="Salesforce Duplicate Management: How to Stop Duplicates"
        description="Learn how Salesforce matching rules and duplicate rules work, how to find and merge duplicate records, and how to prevent new duplicates."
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
            Salesforce duplicate management is the built-in feature set that finds and handles duplicate records. Matching rules decide when two records look alike, and duplicate rules decide what happens next: alert the user, block the save or log the duplicate for a report. Standard rules cover accounts, contacts, leads and person accounts.
          </p>
          <p>
            Ask a sales team where their duplicates come from and most will blame "the system". The real sources are more ordinary: a rep who couldn't find the account and created a new one, a web form that adds a lead every time someone downloads a guide, an import that matched on name instead of email. Two copies of a customer means two owners, split activity history and reports that don't add up. This guide explains how Salesforce duplicate management works, how to clean up what you already have and how to keep new duplicates out.
          </p>

          <div className="hsc-takeaways">
            <h2>Key Takeaways</h2>
            <p className="text-sm text-gray-500">Checked 1 December 2026</p>
            <ul>
              <li>Salesforce finds duplicates with two parts: matching rules that compare fields and duplicate rules that alert, block or report (Salesforce Help).</li>
              <li>You can run up to five active duplicate rules per object, and each duplicate rule can use up to three matching rules (Salesforce Help).</li>
              <li>Duplicate jobs, which scan your whole org for existing duplicates, are available only in Performance and Unlimited editions (Salesforce Help).</li>
              <li>Duplicate rules don't run on manual merges, undeleted records or lead conversion without Apex Lead Convert (Salesforce Help).</li>
            </ul>
          </div>

          <ul className="hsc-stats">
            <li><strong>5</strong><span>active duplicate rules allowed per object (Salesforce Help)</span></li>
            <li><strong>3</strong><span>matching rules allowed in each duplicate rule (Salesforce Help)</span></li>
            <li><strong>1,000,000</strong><span>duplicates across completed duplicate jobs before new jobs stop (Salesforce Help)</span></li>
          </ul>

          <section id="what-is">
            <span className="hsc-kicker">The Basics</span>
            <h2>What Is Salesforce Duplicate Management?</h2>
            <p>Salesforce duplicate management is a set of tools that detect possible duplicates when records are created or edited, group them for review and help you merge them. It is included in Essentials, Professional, Enterprise, Performance, Unlimited and Developer editions.</p>
            <p>
              According to Salesforce's guide to the <a href="https://help.salesforce.com/s/articleView?id=sales.duplicate_detection_and_handling.htm&amp;language=en_US&amp;type=5" rel="nofollow noopener" target="_blank">duplicate detection and handling process</a>, the feature has four working parts:
            </p>
            <ul className="hsc-plainList">
              <li><strong>Matching rules:</strong> an equation that decides how to compare fields in a pair of records</li>
              <li><strong>Duplicate rules:</strong> what Salesforce does when a matching rule finds a possible duplicate</li>
              <li><strong>Duplicate record sets:</strong> groups of records flagged as duplicates when rules or jobs run</li>
              <li><strong>Duplicate jobs:</strong> scans that find duplicates already sitting in your org (Performance and Unlimited editions only)</li>
            </ul>
            <p>Duplicates can be caught when a user saves a record, and also during other processes such as imports and API loads.</p>
          </section>

          <section id="matching-vs-duplicate-rules">
            <span className="hsc-kicker">How It Works</span>
            <h2>How Do Matching Rules and Duplicate Rules Work Together?</h2>
            <p>A matching rule finds the possible duplicate, and a duplicate rule decides the action. One without the other does nothing useful, so you always set them up as a pair.</p>
            <DataTable
              caption="Comparison of matching rules, duplicate rules and duplicate jobs"
              head={["","Matching rule","Duplicate rule","Duplicate job"]}
              rows={[
                ["What it does","Compares fields in two records","Acts when a match is found","Scans existing records in bulk"],
                ["When it runs","Called by a duplicate rule or job","On create and edit","When an admin runs it"],
                ["Main settings","Fields, exact or fuzzy method, blank field handling","Allow or block, alert text, report, conditions","Object and matching rule"],
                ["Limit","Up to 5 active per object","Up to 5 active per object","Stops at 1,000,000 duplicates in completed jobs"],
                ["Editions","Essentials and above","Essentials and above","Performance and Unlimited"],
              ]}
            />
            <p><strong>Matching methods.</strong> Each field in a matching rule uses a method. Exact needs an identical value. Fuzzy methods catch near matches: Edit Distance and Jaro-Winkler for typos, Metaphone 3 for names that sound alike, Initials and Name Variant for first names such as Bob and Robert. The <a href="https://trailhead.salesforce.com/content/learn/modules/sales_admin_duplicate_management/sales_admin_duplicate_management_unit_2" rel="nofollow noopener" target="_blank">Trailhead unit on preventing duplicate data</a> lists each method with the fields it suits.</p>
            <p><strong>Duplicate rule actions.</strong> For each rule you choose what happens on create and on edit:</p>
            <ul className="hsc-plainList">
              <li><strong>Allow:</strong> the user can save, usually after seeing an alert with the possible matches</li>
              <li><strong>Block:</strong> the user can't save until the duplicate is resolved</li>
              <li><strong>Report:</strong> the saved record and its matches go into a duplicate record set you can report on</li>
            </ul>
            <p>A common setup is to block on contacts, where an email match is reliable, and allow with an alert on accounts, where two companies can share a similar name.</p>
          </section>

          <section id="default-rules">
            <span className="hsc-kicker">Default Settings</span>
            <h2>Are Salesforce Duplicate Rules Turned On by Default?</h2>
            <p>Partly. Salesforce ships standard matching and duplicate rules for accounts, contacts, leads and person accounts, and the standard account duplicate rule is activated by default. Check every object in Setup rather than assuming.</p>
            <p>Go to Setup, search for Duplicate Rules and look at the Active column. Older orgs (created in Winter '15 or earlier) had to activate standard rules by hand, and person account rules need activating after person accounts are turned on. A common gap is rules that are active but set to Allow with no report, which means users see an alert, click past it and nobody ever counts the result.</p>
          </section>

          <section id="find-duplicates">
            <span className="hsc-kicker">Finding Duplicates</span>
            <h2>How Do You Find Duplicate Records in Salesforce?</h2>
            <p>Use a duplicate record report for new duplicates, a duplicate job for existing ones if your edition allows it, and a simple sorted report if it doesn't. Start with the object that hurts the most, usually accounts or leads.</p>
            <ol className="hsc-plainList">
              <li><strong>Turn on the Report option</strong> in each duplicate rule, so every flagged save goes into a duplicate record set.</li>
              <li><strong>Create a custom report type</strong> with your object as the primary object and Duplicate Record Items as the related object. This gives you a live duplicate report.</li>
              <li><strong>Run a duplicate job</strong> (Performance and Unlimited) from Setup, choosing the object and matching rule. Results open as duplicate record sets you can review and merge.</li>
              <li><strong>On other editions,</strong> export accounts or contacts and sort by email domain, website, phone or a cleaned company name. Our guide to <Link href="/blogs/salesforce-data-loader">Salesforce Data Loader</Link> shows how to export records with their IDs for this review.</li>
              <li><strong>Count before you fix.</strong> Write down the number of duplicate sets per object, so you can show the improvement later.</li>
            </ol>
            <p>Note that duplicate jobs can run on custom objects, but you can't compare and merge those records from the job results.</p>
          </section>

          <section id="clean-up">
            <span className="hsc-kicker">Clean-Up</span>
            <h2>How Do You Clean Up Duplicates You Already Have?</h2>
            <p>Agree on which record wins, merge in small batches and keep a backup. Merging is permanent in practice, so the decisions matter more than the clicks.</p>
            <p>Here is the clean-up routine we follow:</p>
            <div className="hsc-steps">
              <div className="hsc-step"><h3>Back up first</h3><p>Export the affected records with their IDs and the fields you plan to change.</p></div>
              <div className="hsc-step"><h3>Set winner rules</h3><p>Decide which record survives: the one with open opportunities, the oldest, or the one synced to your ERP. Write the rule down.</p></div>
              <div className="hsc-step"><h3>Agree field by field</h3><p>For each field, decide whether the winner's value or the newest value stays. Owner and email are where disputes start.</p></div>
              <div className="hsc-step"><h3>Check integrations</h3><p>If another system stores the Salesforce ID, a merge can break the link. List those systems before you start.</p></div>
              <div className="hsc-step"><h3>Merge in small batches</h3><p>Start with 20 to 50 sets, check them with the owners, then speed up.</p></div>
              <div className="hsc-step"><h3>Clean the source</h3><p>Fix the form, import or integration that created the duplicates, or they come back next month.</p></div>
            </div>
            <aside className="hsc-callout">
              <p><strong>Duplicates piling up faster than your team can merge them?</strong> Our <Link href="/salesforce-support-and-maintenance-services">Salesforce support and maintenance</Link> team sets up matching and duplicate rules, runs the clean-up in batches and fixes the forms and imports that cause the problem. We sign an NDA before we look at your data.</p>
            </aside>
            <p>Checklist before you merge:</p>
            <ol className="hsc-checklist">
              <li>Backup export saved with record IDs</li>
              <li>Winner rule written down and agreed</li>
              <li>Field-by-field choices agreed with record owners</li>
              <li>Integrations that store Salesforce IDs listed</li>
              <li>First batch of 20 to 50 sets checked by hand</li>
              <li>Source of the duplicates found and fixed</li>
              <li>Duplicate rules set to Report so you can track new ones</li>
            </ol>
          </section>

          <section id="why-duplicates-get-through">
            <span className="hsc-kicker">Gaps</span>
            <h2>Why Do Duplicates Still Get Through?</h2>
            <p>Duplicate rules skip some save paths, only run on edits to fields in the matching rule, and depend on the user's field access. Most "the rule didn't work" tickets come down to one of these.</p>
            <p>Salesforce lists these <a href="https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&amp;language=en_US&amp;type=5" rel="nofollow noopener" target="_blank">conditions where duplicate rules don't run</a>:</p>
            <ul className="hsc-plainList">
              <li>Records created with Quick Create or Community Self-Registration</li>
              <li>Leads converted to accounts or contacts when Use Apex Lead Convert isn't enabled</li>
              <li>Records restored with the Undelete button</li>
              <li>Records added through Lightning Sync or Einstein Activity Capture</li>
              <li>Records merged manually</li>
            </ul>
            <p>Three more gaps catch teams out. An edit only triggers the rule when the edited field is part of the matching rule. If the user can't see a field used in the matching rule, the rule doesn't work as expected. And records saved at the same moment, such as rows in one import batch, aren't compared with each other, only with records already in Salesforce.</p>
            <p>Integrations are the other big source. Every form tool, marketing platform or ERP connection that creates records needs its own match logic, usually an upsert on an External ID or email. Our post on <Link href="/blogs/salesforce-integration-blog">Salesforce integration types and patterns</Link> covers where that logic belongs.</p>
          </section>

          <section id="tools">
            <span className="hsc-kicker">Tools</span>
            <h2>Do You Need a Duplicate Management Tool From AppExchange?</h2>
            <p>Not always. Native rules cover prevention well for most small and mid-size orgs. A paid tool makes sense when you need bulk merging, scheduled clean-ups, custom object merges or duplicate jobs on an edition that doesn't include them.</p>
            <p>Salesforce's AppExchange team has a guide to nine deduplication apps, including Cloudingo, DemandTools and Plauti Deduplicate. Before you buy one, ask three questions:</p>
            <ul className="hsc-plainList">
              <li><strong>Is the problem new duplicates or old ones?</strong> New ones are a rules and source problem. A tool mostly helps with the backlog.</li>
              <li><strong>How many records are affected?</strong> A few hundred sets can be merged by hand over a few weeks. Tens of thousands need bulk tools.</li>
              <li><strong>Who will own it?</strong> A tool nobody checks after month two is shelfware. Someone needs a weekly look at the duplicate report.</li>
            </ul>
          </section>

          <section id="why-saasverse">
            <span className="hsc-kicker">Why Saasverse</span>
            <h2>Why Saasverse for Salesforce Data Quality Work?</h2>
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
            <h2>Conclusion: Stop the Source, Then Clean the Backlog</h2>
            <p>Salesforce duplicate management gives you what most orgs need: matching rules to spot near matches, duplicate rules to alert, block or report, and duplicate jobs on Performance and Unlimited editions to find old duplicates. The work is in the decisions. Check which rules are active, turn on reporting, fix the forms and imports that create duplicates, then merge the backlog in small batches with a backup. If your sales team works in <Link href="/salesforce-sales-cloud">Salesforce Sales Cloud</Link> and doesn't trust its account list, <Link href="/contact-us">talk to Saasverse about a duplicate clean-up</Link>. We reply within 24 hours.</p>
            <div className="hsc-cta">
              <h3 className="text-xl md:text-2xl font-bold mb-3">Need Help Cleaning Up Salesforce Duplicates?</h3>
              <p className="text-gray-200">Talk to our Salesforce team about preventing duplicate records and cleaning up your existing data.</p>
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
