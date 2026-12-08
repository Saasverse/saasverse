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

/* Inline code (formulas) */

.hsc-article code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.85em;
  background: #edf1fb;
  color: var(--brand-deep);
  padding: 0.1rem 0.3rem;
  border-radius: 0.25rem;
  overflow-wrap: anywhere;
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
const URL_PATH = "https://www.saasverse.in/blogs/salesforce-backup-and-restore";
const TITLE = "Salesforce Backup and Restore: Native Options, What They Miss and How to Build a Plan";
const DESCRIPTION = "Understand Salesforce backup and restore options, native export limits, recovery steps and how to build a tested data protection plan.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PATH },
  openGraph: {
    title: TITLE, description: DESCRIPTION, url: URL_PATH, type: "article", siteName: "Saasverse",
    images: [{ url: "/images/blogs/salesforce-backup-and-restore.webp", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/blogs/salesforce-backup-and-restore.webp"] },
};

const toc = [
  { id: "what-is", label: "What Does Backup and Restore Mean in Salesforce?" },
  { id: "causes", label: "What Usually Causes Data Loss in Salesforce?" },
  { id: "options", label: "What Backup Options Does Salesforce Offer?" },
  { id: "weekly-export", label: "How Do You Set Up the Salesforce Weekly Export?" },
  { id: "restore", label: "How Do You Restore Salesforce Data After a Mistake?" },
  { id: "checklist", label: "Salesforce Backup Strategy Checklist" },
  { id: "why-saasverse", label: "Why Saasverse for Salesforce Data Protection Work?" },
  { id: "conclusion", label: "Conclusion: A Backup Only Counts If You Can Restore It" },
  { id: "faq", label: "Frequently Asked Questions" },
];

const faqs: [string, string][] = [
  ["Does Salesforce back up my data automatically?", "Not without setup. You can schedule the Data Export Service to create CSV copies weekly or monthly, depending on your edition, but you must download them within 48 hours and reload them yourself. Daily backups with built-in restore need a paid product such as Backup & Recover or a third-party tool."],
  ["What is the difference between Salesforce backup and recovery?", "Backup is making and storing a copy of your Salesforce data and metadata somewhere safe. Recovery, or restore, is putting that copy back after something goes wrong. Salesforce describes backup as a process and recovery as an action. Many teams have backups but have never practiced a recovery, which is where problems appear."],
  ["How long do deleted records stay in the Salesforce Recycle Bin?", "Deleted records stay in the Recycle Bin for 15 days, and you can undelete them during that time. After an item is permanently deleted from the bin, you can't recover it from there. The Recycle Bin doesn't help with fields that were overwritten, so you still need a separate backup for those."],
  ["How often can I run the Salesforce Data Export?", "Enterprise, Performance and Unlimited Editions can export weekly, once every 7 days. Other editions, except Database.com, can export monthly, once every 29 days. You can run it on a schedule or manually. Each run produces zip files of CSVs that are deleted 48 hours after Salesforce emails you, so download them promptly."],
  ["Does the Salesforce weekly export include metadata?", "No. The Data Export Service exports record data as CSV files and can include files and attachments, but not configuration such as flows, page layouts or Apex code. Back up metadata separately with version control, a deployment tool that retrieves metadata, or a backup product that covers metadata alongside data."],
  ["How do I restore Salesforce data from a CSV backup?", "Stop the cause, find the affected records, then use Data Loader to update or insert them from your backup file. Test in a sandbox first, load parent objects before child objects, and map old record IDs to new ones for anything you insert again. Check the result with a report before closing the issue."],
  ["Is Salesforce Backup & Recover worth it for a small org?", "It depends on how much data you can afford to lose and how fast you need it back. If a week of lost changes is acceptable and you can restore manually, the free weekly export may be enough. If you need daily copies, metadata backup and quick record level restores, a paid product is worth pricing."],
  ["How often should we test a Salesforce restore?", "Test a restore at least once a quarter, and after big changes such as a new integration or data model update. Load a sample from your backup into a sandbox, check relationships and owners, and time how long it takes. Write down the steps so someone other than the usual admin can follow them."],
];

function DataTable({ caption, head, rows, codeCols = [] }: { caption: string; head: string[]; rows: string[][]; codeCols?: number[] }) {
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
                : <td key={j}>{codeCols.includes(j) ? <code>{cell}</code> : cell}</td>)}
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
      headline: TITLE,
      description: DESCRIPTION,
      mainEntityOfPage: { "@type": "WebPage", "@id": URL_PATH },
      image: ["https://www.saasverse.in/images/blogs/salesforce-backup-and-restore.webp"],
      author: { "@type": "Person", name: "Poorvi Tailang", jobTitle: "Salesforce Developer", worksFor: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" } },
      publisher: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" },
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
      inLanguage: "en-US",
      keywords: "salesforce backup and restore, salesforce data backup, salesforce recovery, salesforce data export",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.saasverse.in/" },
        { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.saasverse.in/blogs" },
        { "@type": "ListItem", position: 3, name: TITLE, item: URL_PATH },
      ],
    },
  ];

  return (
    <div className={`hsc-page ${display.variable} ${text.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBanner
        image="/images/banner/banner002.webp"
        title={TITLE}
        description="Understand Salesforce backup options, what native tools miss, and how to restore data safely after a mistake."
      />

      <div className="hsc-layout">
        <aside className="hsc-toc" aria-label="In this guide">
          <p className="hsc-tocTitle">In this guide</p>
          <ol>
            {toc.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}
          </ol>
        </aside>

        <article className="hsc-article">
<p>Salesforce backup and restore means keeping a separate copy of your org's data and metadata, and having a tested way to put it back after a bad import, a faulty automation or an accidental delete. Native options include the Recycle Bin, the weekly or monthly Data Export Service and Salesforce's paid Backup & Recover product.</p>
<p>Most teams find out how their backup works on the worst possible day. Someone runs an update with the wrong file, or a flow overwrites a field on 40,000 records, and the only copy is a CSV from three weeks ago that nobody has practiced putting back. This guide covers the Salesforce backup and restore options, what each can and can't do, how to restore data safely, and a checklist for a plan your team can run.</p>
<div className="hsc-takeaways"><p className="kt-title"><strong>Key takeaways</strong> (checked 8 Dec 2026)</p><ul><li>Salesforce Help: the Data Export Service creates backup files weekly or monthly depending on your edition, and the zip files are deleted 48 hours after the email is sent (not counting weekends).</li><li>Salesforce Help: the export service isn't supported in sandboxes, and it gives you CSV files, not a restore button.</li><li>Salesforce Help: Backup & Recover runs on the Own from Salesforce platform as a separate application with its own login, and its backup services run daily for production data and metadata.</li><li>Salesforce: backup is the process of copying data to secondary storage, and recovery is the action of retrieving and restoring it.</li></ul></div>
<ul className="hsc-stats"><li><strong>Every 7 days</strong><span>most frequent manual Data Export in Enterprise, Performance and Unlimited (Salesforce Help)</span></li><li><strong>48 hours</strong><span>time to download export files before they are deleted (Salesforce Help)</span></li><li><strong>Daily</strong><span>how often Backup & Recover backs up production data and metadata (Salesforce Help)</span></li></ul>

          <section id="what-is">
            <span className="hsc-kicker">The Basics</span>
            <h2>What Does Backup and Restore Mean in Salesforce?</h2>
            <p>A backup is a copy of your Salesforce records, files and configuration kept outside the live data. A restore is putting that copy back, either a few records or a whole object, without breaking the links between them.</p>
            <p>Salesforce's own <a href="https://www.salesforce.com/platform/data-backup-recovery/guide/" target="_blank" rel="nofollow noopener">guide to data backup and recovery</a> puts it simply: backup is the process of duplicating data and storing it safely in secondary storage, and recovery is the action of retrieving and restoring that same data.</p>
            <p>The second half is where most plans fall short. A restore in Salesforce has to deal with record IDs, parent and child relationships, owners, and the automation that fires when records are saved. A plan that has never been tested is only half a plan.</p>
            <p>It also helps to separate two kinds of backup:</p>
            <ul><li><strong>Data:</strong> accounts, contacts, opportunities, cases, custom object records, files and attachments.</li><li><strong>Metadata:</strong> fields, page layouts, flows, Apex code, permission sets, reports and other configuration.</li></ul>
            <p>A good Salesforce backup strategy covers both.</p>
          </section>

          <section id="causes">
            <span className="hsc-kicker">The Risks</span>
            <h2>What Usually Causes Data Loss in Salesforce?</h2>
            <p>Most Salesforce data loss comes from people and automation inside the org, not from outages. Bulk imports with the wrong mapping, flows or triggers that overwrite fields, integrations that sync bad values, and accidental mass deletes are the usual causes.</p>
            <p>The usual situations:</p>
            <ul><li><strong>A bulk update with the wrong column.</strong> An update file maps Phone into Mobile, or blanks a field because the column was empty. Our guide to <a href="https://www.saasverse.in/blogs/salesforce-data-loader">using Salesforce Data Loader safely</a> covers the checks to run before any load.</li><li><strong>Automation that fires on old records.</strong> A new flow or trigger runs when an old record is edited and overwrites a value nobody meant to change.</li><li><strong>An integration sending bad data.</strong> A sync job from an ERP or marketing tool pushes blanks or wrong values on its next run.</li><li><strong>A cascade delete.</strong> Deleting an account can also delete related records such as contacts and opportunities, so one click removes far more than expected.</li><li><strong>A metadata change.</strong> Someone deletes a field and the data in it is gone.</li></ul>
            <p>Salesforce's guide also lists cyberattacks, technical failures and ransomware. For most small and mid-sized orgs, though, the realistic risk is the Monday morning import, not a disaster.</p>
          </section>

          <section id="options">
            <span className="hsc-kicker">Your Options</span>
            <h2>What Backup Options Does Salesforce Offer?</h2>
            <p>Salesforce gives you the Recycle Bin for recent deletes, the Data Export Service for scheduled CSV copies, manual exports with reports or Data Loader, and paid backup products that back up daily and restore records for you.</p>
            <div className="hsc-tableWrap"><table><colgroup><col style={{width: "20%"}} /><col style={{width: "20%"}} /><col style={{width: "20%"}} /><col style={{width: "20%"}} /><col style={{width: "20%"}} /></colgroup><thead><tr className="header"><th>Option</th><th>What it covers</th><th>How often</th><th>Can it restore?</th><th>Watch out for</th></tr></thead><tbody><tr className="odd"><td>Recycle Bin</td><td>Records a user deleted</td><td>Kept for 15 days after deletion</td><td>Yes, undelete from the bin</td><td>Doesn't help with overwritten fields; items deleted from the bin can't be recovered</td></tr><tr className="even"><td>Data Export Service</td><td>Record data as CSV files in zip archives</td><td>Weekly (Enterprise, Performance, Unlimited) or monthly (all editions except Database.com)</td><td>No, you restore yourself with Data Loader</td><td>Files deleted 48 hours after the email; formula and roll-up fields left out; not in sandboxes</td></tr><tr className="odd"><td>Report export or Data Loader export</td><td>The objects and fields you choose</td><td>Whenever you run it</td><td>No, manual reload</td><td>Easy to miss objects; no history unless you keep the files</td></tr><tr className="even"><td>Sandbox refresh or metadata deploy tools</td><td>Configuration (metadata)</td><td>When you refresh or retrieve</td><td>Partly, by deploying back</td><td>A sandbox copy is not a backup plan for data</td></tr><tr className="odd"><td>Salesforce Backup & Recover (paid)</td><td>Data, files and metadata, production and sandbox</td><td>Daily</td><td>Yes, restore from inside the product</td><td>Add-on licence; check which version your org has</td></tr></tbody></table></div>
            <p>On the paid side, the naming can confuse people. Salesforce Help describes Backup & Recover as running on the Own from Salesforce platform, as a separate application with its own login. According to the <a href="https://help.salesforce.com/s/articleView?language=en_US&amp;id=platform.backup_recover_o_get_started.htm&amp;type=5" target="_blank" rel="nofollow noopener">Backup & Recover get started guide</a>, it backs up production data (records, files, content documents, Chatter posts) and production metadata (custom fields, Apex code, page layouts, reports, permission sets), plus sandbox data and metadata. It takes a full weekly backup followed by daily synthetic full backups.</p>
            <p>Salesforce also has an older Salesforce Backup app that installs as a managed package, and in April 2026 it announced Backup & Recover Next, a fully native version available in select regions at first. Third-party tools on AppExchange do a similar job. Compare any of them on restore features, not only on backup schedules.</p>
            <div className="hsc-callout"><p><strong>Not sure your current backup would actually work?</strong> Our <a href="https://www.saasverse.in/salesforce-support-and-maintenance-services">Salesforce support and maintenance services</a> team can check what is backed up today, run a test restore in a sandbox and write down the steps for your team. We sign an NDA before we look at your org.</p></div>
          </section>

          <section id="weekly-export">
            <span className="hsc-kicker">How To</span>
            <h2>How Do You Set Up the Salesforce Weekly Export?</h2>
            <p>Go to Setup, search for Data Export, choose Schedule Export, pick the objects and the frequency, and save. Salesforce emails you when the files are ready, and you have 48 hours to download them.</p>
            <ol type="1"><li><strong>Open Setup</strong> and type Data Export in Quick Find.</li><li><strong>Click Schedule Export.</strong> Use Export Now only for a one-off copy.</li><li><strong>Choose the encoding</strong> and tick the options you need, such as including images, documents and attachments, or Salesforce Files.</li><li><strong>Pick the frequency:</strong> weekly in Enterprise, Performance and Unlimited, or monthly in other editions.</li><li><strong>Select the objects.</strong> Include all data unless you have a reason not to. Missing one custom object is a common gap.</li><li><strong>Save,</strong> then make sure the person who gets the email can download within 48 hours, even on leave.</li><li><strong>Store the files</strong> somewhere secure outside Salesforce, with clear names by date, and keep several weeks of copies.</li></ol>
            <p>Salesforce Help on <a href="https://help.salesforce.com/s/articleView?id=sf.admin_exportdata.htm&amp;type=5" target="_blank" rel="nofollow noopener">exporting backup data</a> notes that each zip file can be up to about 512 MB, so a large org gets several files. It also says formula and roll-up summary fields are not included, which is fine because Salesforce recalculates them.</p>
            <p>The weekly export is a good free baseline, but up to a week of changes can be lost between exports, metadata isn't included, and restoring is manual.</p>
          </section>

          <section id="restore">
            <span className="hsc-kicker">Restore</span>
            <h2>How Do You Restore Salesforce Data After a Mistake?</h2>
            <p>Stop whatever caused the damage, work out exactly which records and fields changed, restore into a sandbox first, then reload production in parent to child order with automation paused where needed. Check the result with a report before telling users it is fixed.</p>
            <ol type="1"><li><strong>Stop the cause.</strong> Pause the integration, deactivate the flow or stop the scheduled job so the damage doesn't grow.</li><li><strong>Measure the damage.</strong> Use reports, list views and Field History Tracking to find which records and fields changed and when.</li><li><strong>Check the Recycle Bin first.</strong> If records were deleted in the last 15 days, undelete them from the bin. Related records restore with them where Salesforce supports it.</li><li><strong>Pick the right backup.</strong> Choose the copy from just before the problem started, not the newest one.</li><li><strong>Test in a sandbox.</strong> Load a sample into a <a href="https://www.saasverse.in/blogs/salesforce-sandbox">Salesforce sandbox</a> and check that relationships, owners and record types come back correctly.</li><li><strong>Plan the order.</strong> Restore parents before children, for example accounts, then contacts, then opportunities. Records inserted again get new IDs, so map old IDs to new ones for child records.</li><li><strong>Pause automation that would misfire,</strong> such as emails to customers or flows that change ownership, using an approved bypass.</li><li><strong>Restore in production</strong> with Data Loader or your backup tool, starting with a small batch.</li><li><strong>Verify and record it.</strong> Compare record counts and key fields with a report, then write down what happened and how long it took.</li></ol>
            <p>For field overwrites, update only the damaged fields rather than deleting and reinserting, so records keep their IDs, history and links.</p>
          </section>

          <section id="checklist">
            <span className="hsc-kicker">Checklist</span>
            <h2>Salesforce Backup Strategy Checklist</h2>
            <p>A working backup plan names an owner, covers data and metadata, keeps copies outside Salesforce, and is tested with a real restore at least once a quarter. Use this list to check yours.</p>
            <ul className="hsc-checklist"><li>
One named owner for backups and a second person who can cover
</li><li>
The weekly or monthly Data Export is scheduled and includes all objects and files you need
</li><li>
Export files are downloaded within 48 hours and stored securely outside Salesforce
</li><li>
Metadata is backed up too, through version control, a deploy tool or a backup product
</li><li>
You know how much data you could lose between backups and the business has agreed it
</li><li>
A test restore into a sandbox has been done in the last 90 days
</li><li>
Written restore steps exist, including object order and automation to pause
</li><li>
Access to backup files and tools is limited and reviewed like any other sensitive system
</li></ul>
            <p>If nobody on your team has time to own this, our <a href="https://www.saasverse.in/salesforce-managed-services">Salesforce managed services</a> include monthly checks like these alongside admin requests and release testing.</p>
          </section>

          <section id="why-saasverse">
            <span className="hsc-kicker">Why Saasverse</span>
            <h2>Why Saasverse for Salesforce Data Protection Work?</h2>
            <ul><li>Salesforce Partner with Navigator Expert status</li><li>50+ certified people across admin, developer, consultant and architect roles</li><li>120+ projects for 41 clients in 19 countries</li><li>ISO 27001 and Cyber Essentials Plus certified</li><li>Offices in Jaipur and Boston</li><li>Rated 5.0 on Clutch</li></ul>
          </section>

          <section id="conclusion">
            <h2>Conclusion: A Backup Only Counts If You Can Restore It</h2>
            <p>Salesforce backup and restore is less about the tool and more about the habit. Use the Recycle Bin for recent deletes, schedule the Data Export Service as a free baseline, and look at Backup & Recover or another backup product if you need daily copies, metadata and restores from one place. Whatever you choose, test a restore in a sandbox, write down the steps and name an owner. If you'd like a second pair of eyes on your current setup, <a href="https://www.saasverse.in/contact-us">talk to Saasverse about your Salesforce backup plan</a>. We reply within 24 hours.</p>
            <div className="hsc-cta">
              <h3 className="text-xl md:text-2xl font-bold mb-3">Need Help With Salesforce Backup and Restore?</h3>
              <p className="text-gray-200">Talk to our Salesforce team about data protection, backup planning and restore testing.</p>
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
