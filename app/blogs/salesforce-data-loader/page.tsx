import type { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import PageBanner from "@/app/components/PageBanner";
import CTASection from "@/app/components/Home/CTASection";
import BlogSlider from "@/app/components/BlogSlider";

const display = Bricolage_Grotesque({ variable: "--font-display", display: "swap", subsets: ["latin"] });
const text = Newsreader({ variable: "--font-text", display: "swap", subsets: ["latin"] });

const URL_PATH = "https://www.saasverse.in/blogs/salesforce-data-loader";
const TITLE = "Salesforce Data Loader: What It Is and How to Use It";
const DESCRIPTION = "Salesforce Data Loader explained: what it does, when to use it instead of the Data Import Wizard, how to install it, and how to run a safe first load.";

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
  list-style-type: decimal;
  list-style-position: outside;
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

/* Tailwind Preflight removes native list markers, so restore them here. */
ol.hsc-plainList {
  list-style-type: decimal;
  list-style-position: outside;
}

ul.hsc-plainList {
  list-style-type: disc;
  list-style-position: outside;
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


export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PATH },
  openGraph: {
    title: TITLE, description: DESCRIPTION, url: URL_PATH, type: "article", siteName: "Saasverse",
    images: [{ url: "/images/blogs/salesforce-data-loader.webp", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/blogs/salesforce-data-loader.webp"] },
};

const toc = [
  { id: "what-is-data-loader", label: "What is Salesforce Data Loader?" },
  { id: "data-loader-vs-import-wizard", label: "Data Loader vs Data Import Wizard" },
  { id: "install", label: "How do you install Salesforce Data Loader?" },
  { id: "run-a-load", label: "How do you run a load with Data Loader?" },
  { id: "settings", label: "Which Data Loader settings matter most?" },
  { id: "limitations", label: "What are the limitations of Salesforce Data Loader?" },
  { id: "why-saasverse", label: "Why Saasverse?" },
  { id: "conclusion", label: "Conclusion" },
  { id: "faq", label: "Frequently asked questions" },
];

const faqs = [
  ["What is Data Loader in Salesforce?", "Data Loader is a free client application from Salesforce for bulk importing, updating, upserting, deleting and exporting records. You install it on Windows or macOS, connect to your org with OAuth and map CSV columns to Salesforce fields. It supports all standard and custom objects and writes success and error logs for every run."],
  ["Is Salesforce Data Loader free?", "Yes. Salesforce provides Data Loader as a free download from its Developers site, and the source code is public on GitHub. Your org still needs API access and a supported edition. Salesforce's guide lists Enterprise, Performance, Unlimited and Developer editions. The user also needs the API Enabled permission."],
  ["What is the difference between Data Loader and the Data Import Wizard?", "The Data Import Wizard runs in the browser, handles up to 50,000 records and can block duplicates on common objects. Data Loader is a desktop app for up to 150 million records with Bulk API 2.0, supports all objects, and can delete, hard delete and export. Use the wizard for small, simple imports."],
  ["How many records can Data Loader handle?", "Data Loader supports CSV files of up to 150 million records with Bulk API 2.0, according to Salesforce's Data Loader Guide. With the older Bulk API, the download page lists 5 million. For very large files, use Bulk API 2.0, test in a sandbox first and expect automation in your org to affect load speed."],
  ["What date format does Salesforce Data Loader use?", "Salesforce recommends yyyy-MM-ddTHH:mm:ss.SSS+/-HHmm, which includes the time zone offset. Simple formats such as yyyy-MM-dd and MM/dd/yyyy also work. For day-first dates, turn on the European date format setting. Set the time zone in Settings so dates without a time zone don't shift by a day."],
  ["Can Data Loader run on Mac or Linux?", "Data Loader officially runs on macOS 13, 14 and 15 and on Windows 10 and 11. Linux is not officially supported, though the GitHub project shares unofficial steps. Command line batch mode, which is used for scheduled loads, is officially supported only on Windows, so plan scheduled jobs on a Windows machine or server."],
  ["How do I avoid duplicates when loading data?", "Use upsert with an External ID field, such as the record ID from your old system, so matching rows update instead of creating copies. Switch on Salesforce duplicate rules before the load, clean the CSV first and run a 50-record test. Data Loader itself does not run the wizard's duplicate matching."],
  ["Can I undo a Data Loader update or delete?", "Data Loader has no undo button. Records deleted normally go to the Recycle Bin and can be restored for a limited time, but hard-deleted records skip it. Updated values are overwritten. That's why you export the affected records with their IDs before every load, so you can reload the old values if needed."],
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
    {
      "@context": "https://schema.org", "@type": "BlogPosting",
      headline: "Salesforce Data Loader: What It Is and How to Use It Safely",
      description: DESCRIPTION, mainEntityOfPage: { "@type": "WebPage", "@id": URL_PATH },
      image: ["https://www.saasverse.in/images/blogs/salesforce-data-loader.webp"],
      author: { "@type": "Person", name: "Poorvi Tailang", jobTitle: "Salesforce Developer", worksFor: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" } },
      publisher: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" },
      datePublished: "2026-11-30", dateModified: "2026-11-30", inLanguage: "en-US",
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.saasverse.in/" },
      { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.saasverse.in/blogs" },
      { "@type": "ListItem", position: 3, name: "Salesforce Data Loader", item: URL_PATH },
    ] },
  ];

  return <div className={`hsc-page ${display.variable} ${text.variable}`}>
    <style dangerouslySetInnerHTML={{ __html: CSS }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <PageBanner image="/images/banner/banner002.webp" title="Salesforce Data Loader: What It Is and How to Use It Safely" description="Learn what Salesforce Data Loader does, when to use it instead of the Data Import Wizard, how to install it and how to run safe bulk data operations." />
    <div className="hsc-layout">
      <aside className="hsc-toc" aria-label="In this guide"><p className="hsc-tocTitle">In this guide</p><ol>{toc.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ol></aside>
      <article className="hsc-article">
        <p className="text-base leading-7 text-gray-600 mb-6">Salesforce Data Loader is a free desktop app from Salesforce for bulk importing, updating, deleting and exporting records using CSV files. It runs on Windows and macOS, works with standard and custom objects, and handles files of up to 150 million records with Bulk API 2.0. For loads under 50,000 records, the Data Import Wizard is often simpler.</p>
        <p>Most bad data in Salesforce doesn't come from users typing the wrong thing. It comes from one big load on a Friday afternoon: a CSV with the wrong date format, an update file matched on the wrong column, or a delete that nobody tested first. Salesforce Data Loader is the tool most admins reach for, and it is good at its job. This guide covers what it does, when to use it over the Data Import Wizard, how to install it, and a load routine that keeps your data clean.</p>

        <div className="hsc-takeaways"><h2>Key Takeaways</h2><p className="text-sm text-gray-500">Checked 30 November 2026</p><ul>
          <li>Data Loader supports CSV files with up to 150 million records when used with Bulk API 2.0.</li>
          <li>Salesforce recommends the Data Import Wizard for loads under 50,000 records and Data Loader for 50,000 to 150 million.</li>
          <li>Data Loader needs Java Runtime Environment 17 or later and runs on Windows and macOS. Command line batch mode is Windows only.</li>
          <li>Hard delete through the Bulk API skips the Recycle Bin, so those records cannot be recovered there.</li>
        </ul></div>
        <ul className="hsc-stats">
          <li><strong>150 million</strong><span>records per CSV file with Bulk API 2.0</span></li>
          <li><strong>50,000</strong><span>record limit per import in the Data Import Wizard</span></li>
          <li><strong>10,000</strong><span>maximum import batch size with Bulk API, versus 200 with SOAP API</span></li>
        </ul>

        <section id="what-is-data-loader"><span className="hsc-kicker">The Basics</span><h2>What Is Salesforce Data Loader?</h2>
          <p>Salesforce Data Loader is a client application for bulk import and export of Salesforce data. You install it on your computer, log in to your org, point it at a CSV file and map the columns to Salesforce fields.</p>
          <p>It can run seven kinds of operations:</p>
          <ul className="hsc-plainList">
            <li><strong>Insert:</strong> create new records</li><li><strong>Update:</strong> change existing records, matched by Salesforce record ID</li>
            <li><strong>Upsert:</strong> update a record if it matches, create it if not, matched by record ID or an External ID field</li>
            <li><strong>Delete:</strong> send records to the Recycle Bin</li><li><strong>Hard delete:</strong> remove records permanently (Bulk API only)</li>
            <li><strong>Export:</strong> pull records out to a CSV file</li><li><strong>Export all:</strong> export including deleted and archived records</li>
          </ul>
          <p>Every run produces two log files, one for successes and one for errors, each in CSV format. The error file lists every failed row and why it failed, so you can fix and reload just those rows.</p>
          <p>The <a href="https://developer.salesforce.com/docs/platform/data-loader-impl/guide/data-loader-intro.html" target="_blank" rel="nofollow noopener">Salesforce Data Loader Guide</a> lists Enterprise, Performance, Unlimited and Developer editions, and the user needs the API Enabled permission plus the normal permission for each operation.</p>
        </section>

        <section id="data-loader-vs-import-wizard"><span className="hsc-kicker">Choosing a Tool</span><h2>Data Loader vs Data Import Wizard: Which Should You Use?</h2>
          <p>Use the Data Import Wizard for loads under 50,000 records into common objects when you want built-in duplicate checks. Use Data Loader for bigger loads, objects the wizard doesn't support, deletes, exports and scheduled jobs.</p>
          <p>Salesforce's own guidance on <a href="https://developer.salesforce.com/docs/platform/data-loader-impl/guide/when-to-use-the-data-loader.html" target="_blank" rel="nofollow noopener">when to use Data Loader instead of the Data Import Wizard</a> comes down to this:</p>
          <DataTable caption="Data Loader compared with Data Import Wizard" head={["Feature","Data Import Wizard","Data Loader"]} rows={[
            ["Where it runs","In the browser, inside Setup","Desktop app on Windows or macOS"],
            ["Records per load","Up to 50,000","Up to 150 million with Bulk API 2.0"],
            ["Objects","Accounts, contacts, leads, solutions, person accounts, campaign members and custom objects","All objects, including custom objects"],
            ["Operations","Import and update","Insert, update, upsert, delete, hard delete, export, export all"],
            ["Duplicate prevention","Matches on account name and site, contact email or lead email","No wizard-style matching; you control matching with IDs or External IDs"],
            ["Scheduling","No","Command line batch mode on Windows"],
            ["Best for","One-off imports by an admin","Large loads, migrations, clean-ups and backups"],
          ]} />
          <p>A third option is dataloader.io, a web-based tool from Salesforce that runs on MuleSoft's Anypoint Platform. It needs no install and can schedule imports and exports, which suits teams that don't want to keep a desktop app updated.</p>
        </section>

        <section id="install"><span className="hsc-kicker">Setup</span><h2>How Do You Install Salesforce Data Loader?</h2>
          <p>Install Java Runtime Environment 17 or later, download the latest Data Loader zip from Salesforce Developers, unzip it and run the installer. The whole process takes about 15 minutes.</p>
          <ol className="hsc-plainList">
            <li><strong>Check your computer.</strong> Salesforce supports Windows 10 and 11 and macOS 13, 14 and 15. Linux is not officially supported.</li>
            <li><strong>Install Java.</strong> Install JRE 17 or later. Salesforce gives Azul Zulu and Eclipse Temurin as examples. Set JAVA_HOME if the installer asks for it.</li>
            <li><strong>Download Data Loader.</strong> Get the current zip from the <a href="https://developer.salesforce.com/tools/data-loader" target="_blank" rel="nofollow noopener">Salesforce Data Loader download page</a>. Salesforce updates it every release and doesn't support older versions.</li>
            <li><strong>Run the installer.</strong> On Windows run install.bat; on macOS run install.command. On macOS 15 you may need to allow it under Privacy and Security.</li>
            <li><strong>Log in with OAuth.</strong> Data Loader connects with OAuth 2.0. For version 64.0.2 and later, Salesforce recommends an External Client App in your org for login, set up by your admin.</li>
          </ol>
        </section>

        <section id="run-a-load"><span className="hsc-kicker">Running a Load</span><h2>How Do You Run a Load With Data Loader?</h2>
          <p>Prepare a clean CSV, test it in a sandbox, choose the operation, map the fields, run a small batch first and then the full file. Always export a backup of the records you're about to change.</p>
          <p>Here is the routine we follow for any load that touches live data:</p>
          <ol className="hsc-plainList">
            <li><strong>Back up first.</strong> Export the records you plan to update or delete, with their IDs, so you can put them back.</li>
            <li><strong>Clean the CSV.</strong> One header row, one record per row, no merged cells. Save as UTF-8 so accented names survive.</li>
            <li><strong>Fix dates.</strong> Salesforce recommends yyyy-MM-ddTHH:mm:ss.SSS+/-HHmm. Plain yyyy-MM-dd works for date fields. If your file uses day first, turn on "Use European date format" in Settings.</li>
            <li><strong>Pick the match key.</strong> For update you need the Salesforce ID column. For upsert, use an External ID field, such as the ID from your old system, so a rerun can't create duplicates.</li>
            <li><strong>Test in a sandbox.</strong> Run the same file in a sandbox and check automation side effects: flows, validation rules and emails fire on loaded records too. Read our guide to <Link href="/blogs/salesforce-sandbox">Salesforce sandbox types and limits</Link> to choose a suitable test environment.</li>
            <li><strong>Map and save the mapping.</strong> Map each column, then save the mapping file (.sdl) so the next load uses the same setup.</li>
            <li><strong>Run 50 records.</strong> Load a small slice in production, open a few records and check them on screen.</li>
            <li><strong>Run the rest and read the error file.</strong> Fix failed rows and reload only those.</li>
          </ol>
          <aside className="hsc-callout"><p><strong>Planning a big load or a move from another system?</strong> Our <Link href="/salesforce-integration-services">Salesforce integration services</Link> team plans field mapping, External IDs and load order, tests in a sandbox and keeps a rollback file ready. We sign an NDA before we look at your data.</p></aside>
          <p>A quick checklist before you press Finish:</p>
          <ol className="hsc-checklist">
            <li>Backup export saved with record IDs</li><li>Same file tested in a sandbox</li><li>Dates, picklist values and owner IDs checked</li>
            <li>Match key chosen (ID or External ID)</li><li>Automation that sends emails paused or checked</li><li>Mapping file saved</li>
            <li>50-record test run checked on screen</li><li>Error file reviewed after the full run</li>
          </ol>
        </section>

        <section id="settings"><span className="hsc-kicker">Configuration</span><h2>Which Data Loader Settings Matter Most?</h2>
          <p>Four settings cause most problems: the API type, batch size, time zone and hard delete. Check them before every large load.</p>
          <p>The <a href="https://developer.salesforce.com/docs/platform/data-loader-impl/guide/configuring-the-data-loader.html" target="_blank" rel="nofollow noopener">Data Loader settings reference</a> covers each one:</p>
          <ul className="hsc-plainList">
            <li><strong>Bulk API vs SOAP API.</strong> Data Loader uses the SOAP API by default. Switch on "Use Bulk API" or "Use Bulk API 2.0" for large files. Bulk API 2.0 sets batch size automatically.</li>
            <li><strong>Batch size.</strong> The maximum import batch size is 200 records for SOAP and 10,000 for Bulk API. Smaller batches help when triggers or flows hit limits.</li>
            <li><strong>Time zone.</strong> If a date has no time zone, Data Loader uses this setting, or your computer's time zone if it's blank. Wrong settings shift dates by a day.</li>
            <li><strong>Hard delete.</strong> Only works with Bulk API and needs the "Bulk API Hard Delete" permission. Records skip the Recycle Bin, so keep this permission to one or two admins.</li>
          </ul>
          <p>Deleting records you no longer need is also the quickest way to win back space when an org nears its <Link href="/blogs/salesforce-storage-limits">Salesforce storage limits</Link>. Just export first.</p>
        </section>

        <section id="limitations"><span className="hsc-kicker">Limits</span><h2>What Are the Limitations of Salesforce Data Loader?</h2>
          <p>Data Loader has no duplicate checking of its own, no scheduling on macOS, no official Linux support, and it can't undo a load. Most failures come from the file and the org's automation, not the tool.</p>
          <ul className="hsc-plainList">
            <li><strong>No undo.</strong> A wrong update overwrites values. Your backup export is the only rollback.</li>
            <li><strong>No built-in duplicate checks.</strong> Unlike the wizard, it creates whatever is in the file, unless you upsert on an External ID or your duplicate rules block it.</li>
            <li><strong>Automation runs on every row.</strong> Flows, triggers and validation rules fire on loaded records, which can slow a load or send emails you didn't plan.</li>
            <li><strong>Scheduling is Windows only.</strong> Command line batch mode is officially supported only on Windows.</li>
            <li><strong>One object per run.</strong> Related records need loading in order, parents first, then children with lookups by ID or External ID.</li>
            <li><strong>Desktop upkeep.</strong> Someone has to keep Java and Data Loader updated each release.</li>
          </ul>
          <p>If loads like this happen every week, it's usually a sign they should be an integration or a scheduled job instead of a manual task.</p>
        </section>

        <section id="why-saasverse"><span className="hsc-kicker">Why Saasverse</span><h2>Why Saasverse for Salesforce Data Loads and Clean-Up?</h2>
          <ul className="hsc-plainList">
            <li>Salesforce Partner with Navigator Expert status</li><li>50+ certified people across admin, developer, consultant and architect roles</li>
            <li>120+ projects for 41 clients in 19 countries</li><li>ISO 27001 and Cyber Essentials Plus certified</li>
            <li>Offices in Jaipur and Boston</li><li>Rated 5.0 on Clutch</li>
          </ul>
        </section>

        <section id="conclusion"><h2>Conclusion: A Good Load Starts Before You Open Data Loader</h2>
          <p>Salesforce Data Loader is the right tool for large imports, updates, deletes and exports, and the Data Import Wizard is often enough for small imports with duplicate checks. The tool itself is simple. The risk sits in the file, the match key and the automation in your org. Back up, test in a sandbox, run a small batch, then read the error file.</p>
          <p>If you'd like someone to own this work, you can <Link href="/hire-salesforce-admin">hire a Salesforce admin</Link> from our team part time, or <Link href="/contact-us">talk to Saasverse about your data load</Link>. We reply within 24 hours.</p>
          <div className="hsc-cta"><h3 className="text-xl md:text-2xl font-bold mb-3">Need Help With Salesforce Data Loading?</h3><p className="text-gray-200">Talk to our Salesforce team about planning imports, mapping fields, testing data loads and protecting your records.</p><Link href="/contact-us" className="hsc-button">Book a Free Consultation</Link></div>
        </section>

        <section id="faq"><h2>Frequently Asked Questions</h2><div className="hsc-faq">{faqs.map(([question, answer]) => <details key={question}><summary><h3>{question}</h3></summary><p>{answer}</p></details>)}</div></section>

        <section className="py-12 md:py-16" id="author"><div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8"><div className="text-center md:text-left"><span className="text-sm font-semibold uppercase tracking-wider text-blue-700">About the Author</span><h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2 mb-3">Poorvi Tailang</h2><p className="text-gray-600 text-base leading-7">Poorvi is a Salesforce Developer who builds CRM solutions, enterprise integrations and custom applications. She works with newer Salesforce technology such as Agentforce and Einstein AI, and writes about platform updates and development practice.</p></div></div></section>
      </article>
    </div>
    <BlogSlider />
    <CTASection />
  </div>;
}
