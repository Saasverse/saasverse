import type { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import PageBanner from "@/app/components/PageBanner";
import CTASection from "@/app/components/Home/CTASection";
import BlogSlider from "@/app/components/BlogSlider";

const display = Bricolage_Grotesque({ variable: "--font-display", display: "swap", subsets: ["latin"] });
const text = Newsreader({ variable: "--font-text", display: "swap", subsets: ["latin"] });

const URL_PATH = "https://www.saasverse.in/blogs/salesforce-reports-and-dashboards";
const TITLE = "Salesforce Reports and Dashboards: A Practical Guide";
const DESCRIPTION = "Learn how Salesforce reports and dashboards work: report types, the 3 report formats, building a dashboard, who sees what and why your numbers differ.";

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
    images: [{ url: "/images/blogs/salesforce-reports-and-dashboards.webp", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/blogs/salesforce-reports-and-dashboards.webp"] },
};

const toc = [
  { id: "basics", label: "What are Salesforce reports and dashboards?" },
  { id: "report-types", label: "What is a report type, and when do you need a custom one?" },
  { id: "formats", label: "Which Salesforce report format should you use?" },
  { id: "build-report", label: "How do you build a report in Salesforce?" },
  { id: "build-dashboard", label: "How do you build a dashboard from your reports?" },
  { id: "access", label: "Who sees what: folders, running users and dynamic dashboards" },
  { id: "numbers", label: "Why don't my Salesforce report numbers match?" },
  { id: "checklist", label: "Salesforce reports and dashboards checklist" },
  { id: "conclusion", label: "Conclusion" },
  { id: "faq", label: "FAQ" }
];

const faqs = [
  [
    "What is the difference between a report and a dashboard in Salesforce?",
    "A report is a list of records that meet your criteria, shown as rows, groups and totals. A dashboard is a visual page that shows several reports at once as charts, metrics, gauges and tables. Each dashboard widget reads from one source report, so you build and check the reports first."
  ],
  [
    "What are the report formats in Salesforce?",
    "The Lightning report builder offers three main formats: Tabular, Summary and Matrix. Tabular is a plain list and the default. Summary groups rows with subtotals and charts. Matrix groups by rows and columns. Salesforce also offers joined reports, which combine blocks from several report types but can't feed a dashboard."
  ],
  [
    "What is a report type in Salesforce?",
    "A report type is a template that decides which objects and fields a report can use. Each one has a primary object and can include related objects. Salesforce provides many standard report types, and admins with the Manage Custom Report Types permission can build custom ones for other object relationships."
  ],
  [
    "How do I create a dashboard in Salesforce?",
    "Build and test the source reports first. Then open the Dashboards tab, create a dashboard in a shared folder, add one widget per report with + Widget, pick a chart type, add filters with + Filter if needed, set who the dashboard runs as and save it."
  ],
  [
    "What is a dynamic dashboard in Salesforce?",
    "A dynamic dashboard is a dashboard where the running user is always the logged-in viewer. Each person sees only the records their own access allows, so one dashboard can serve a whole team. You set it by choosing the dashboard viewer under View Dashboard As. Dynamic dashboards can't be saved in private folders."
  ],
  [
    "Why does my Salesforce dashboard show different numbers from my report?",
    "Usually the dashboard runs as a different user than you, so it sees a different set of records. Other causes are different filters, a dashboard filter applied on top of the report, or a widget showing a different summary field. Open the source report and compare its filters and running user."
  ],
  [
    "Can a joined report be used on a dashboard?",
    "No. Trailhead notes that you can't choose joined reports or historical trend reports as a dashboard widget's source. If you need that data on a dashboard, build separate summary or matrix reports for each part and add them as separate widgets."
  ],
  [
    "When do you need more than standard Salesforce reports?",
    "Standard reports work well for data inside Salesforce. Teams usually need more when they want to combine Salesforce data with data from other systems, analyze large data volumes, or build advanced analysis. That is when tools such as CRM Analytics or Tableau are worth a look."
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
    { "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${URL_PATH}#article`, headline: "Salesforce Reports and Dashboards: How They Work, How to Build Them and Why the Numbers Don't Match", description: DESCRIPTION, image: ["https://www.saasverse.in/images/blogs/salesforce-reports-and-dashboards.webp"], author: { "@type": "Person", name: "Poorvi Tailang", jobTitle: "Salesforce Developer", worksFor: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" } }, publisher: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" }, datePublished: "2026-12-14", dateModified: "2026-12-14", mainEntityOfPage: URL_PATH, keywords: "Salesforce reports, Salesforce dashboards, report types, report formats, dynamic dashboards" },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.saasverse.in/" }, { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.saasverse.in/blogs" }, { "@type": "ListItem", position: 3, name: "Salesforce Reports and Dashboards", item: URL_PATH }] },
  ];

  return <div className={`hsc-page ${display.variable} ${text.variable}`}>
    <style dangerouslySetInnerHTML={{ __html: CSS }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <PageBanner image="/images/banner/banner002.webp" title="Salesforce Reports and Dashboards: A Practical Guide" description="Learn how Salesforce reports and dashboards work: report types, the 3 report formats, building a dashboard, who sees what and why your numbers differ." />
    <div className="hsc-layout">
      <aside className="hsc-toc" aria-label="In this guide"><p className="hsc-tocTitle">In this guide</p><ol>{toc.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ol></aside>
      <article className="hsc-article">
 
<p className="hsc-kicker">
Reporting
</p>
 
<h2>Salesforce Reports and Dashboards: How They Work, How to Build Them and Why the Numbers Don't Match</h2>
 
<p className="byline">By <a href="#author">Poorvi Tailang</a>, Salesforce Developer · Published 14 Dec 2026 · Updated 14 Dec 2026 · 9 min read</p>
 
<p>A Salesforce report is a list of records that meet the criteria you set, such as open opportunities closing this quarter. A Salesforce dashboard shows several reports side by side as charts, tables and metrics. Every dashboard widget reads from one source report, so a good dashboard always starts with good reports.</p>
 
<p>Most sales meetings that start with "my numbers say something different" don't have a data problem. They have a reporting problem: two reports built on different report types, one filter nobody can see, or a dashboard running as a user who sees more records than the person reading it. This guide explains how Salesforce reports and dashboards work, which report format to pick, how to build both step by step, who sees what, and how to fix numbers that don't match.</p>
 
 
<div className="hsc-takeaways"><p><strong>Key takeaways (checked 14 Dec 2026):</strong></p><ul> <li>Trailhead: a report is "a list of records (like opportunities or accounts) that meet the criteria you define", and a dashboard is "a visual display of key metrics and trends".</li> <li>Trailhead: the Lightning report builder offers three formats, Tabular, Summary and Matrix, and Tabular is the default.</li> <li>Trailhead: each dashboard has a running user whose security settings decide which data the dashboard shows. In a dynamic dashboard, the running user is always the logged-in user.</li> <li>Salesforce Help: custom report types need the Manage Custom Report Types permission, and you can't change the primary object after you save one.</li> </ul></div>
 
<div className="hsc-stats"> <div className="hsc-stat"> <strong>3</strong><span>report formats in the Lightning report builder: Tabular, Summary and Matrix (Trailhead)</span> </div> <div className="hsc-stat"> <strong>1</strong><span>source report behind each dashboard widget (Trailhead)</span> </div> <div className="hsc-stat"> <strong>5</strong><span>filter types: standard, field, filter logic, cross filters and row limits (Trailhead)</span> </div> </div>
 
<p className="hsc-kicker">
The Basics
</p>
 
<h2 id="basics">What Are Salesforce Reports and Dashboards?</h2>
 
<p>Reports answer a question with a list of records. Dashboards put the answers to several questions on one screen. You build reports first, then pick which ones a dashboard shows.</p>
 
<p>The <a href="https://trailhead.salesforce.com/content/learn/modules/lex_implementation_reports_dashboards/lex_implementation_reports_dashboards_overview" rel="nofollow noopener" target="_blank">Trailhead unit on Lightning reports and dashboards</a> defines a report as "a list of records (like opportunities or accounts) that meet the criteria you define" and a dashboard as "a visual display of key metrics and trends for records in your org." It also makes the link between the two plain: "Each dashboard widget is based on a single source report."</p>
 
<p>In practice, teams use them for three jobs:</p>
 
<ul> <li><strong>Daily work lists.</strong> Open cases older than three days, leads with no activity this week, renewals due next month.</li> <li><strong>Team reviews.</strong> Pipeline by stage and owner, cases closed by agent, win rate by lead source.</li> <li><strong>Management views.</strong> One dashboard that shows sales, service and marketing numbers at a glance.</li> </ul>
 
<p>Reports and dashboards come with every Salesforce edition most companies use, and admins can build them with clicks. When the standard tools stop being enough, for example when you need data from outside Salesforce or more advanced analysis, teams usually look at <a href="https://www.saasverse.in/tableau-crm">Salesforce CRM Analytics consulting</a>.</p>
 
<p className="hsc-kicker">
Report Types
</p>
 
<h2 id="report-types">What Is a Report Type, and When Do You Need a Custom One?</h2>
 
<p>A report type decides which records and fields a report can use. Pick the wrong one and the report can't show the data you need, however you filter it. Use a standard report type when it has the objects you need, and a custom report type when it doesn't.</p>
 
<p>Trailhead calls a report type "a template". Each one has a primary object and can include related objects, such as Opportunities with Products or Campaigns with Contacts. Salesforce ships many standard report types, and they cover most needs.</p>
 
<p>You need a custom report type when you want an object relationship the standard types don't offer, or a custom object in a report. The <a href="https://help.salesforce.com/s/articleView?id=xcloud.reports_enhanced_defining_report_types.htm&type=5" rel="nofollow noopener" target="_blank">Salesforce Help guide to custom report types</a> lists the rules worth knowing before you build one:</p>
 
<ul> <li>Creating or updating custom report types needs the Manage Custom Report Types permission.</li> <li>You can't change the primary object after you save the report type.</li> <li>If you choose "each A record must have at least one related B record", only parent records with child records are included.</li> <li>A new custom report type stays hidden from other users until you deploy it.</li> </ul>
 
<p>That third rule causes more confusion than any other. A report type set to "Accounts with Opportunities" leaves out every account that has no opportunity, so a count of accounts from that report will always be lower than your real total.</p>
 
<p className="hsc-kicker">
Report Formats
</p>
 
<h2 id="formats">Which Salesforce Report Format Should You Use?</h2>
 
<p>Use Tabular for plain lists, Summary when you need groups and subtotals, and Matrix when you need to group by rows and columns at the same time. Trailhead says Tabular is the default and the "simplest and fastest" format.</p>
 
<div className="hsc-tableWrap">
  <table>
    <thead>
      <tr className="header">
        <th>Format</th>
        <th>What it does</th>
        <th>Best for</th>
        <th>Works on a dashboard?</th>
      </tr>
    </thead>
    <tbody>
      <tr className="odd">
        <td>Tabular</td>
        <td>One row per record, no groups</td>
        <td>Call lists, mailing lists, data checks</td>
        <td>Yes, with a row limit set</td>
      </tr>
      <tr className="even">
        <td>Summary</td>
        <td>Groups rows, shows subtotals and charts</td>
        <td>Pipeline by stage, cases by owner</td>
        <td>Yes</td>
      </tr>
      <tr className="odd">
        <td>Matrix</td>
        <td>Groups by rows and columns</td>
        <td>Revenue by month and opportunity type</td>
        <td>Yes</td>
      </tr>
    </tbody>
  </table>
</div>
 
<p>Source: <a href="https://trailhead.salesforce.com/content/learn/modules/lex_implementation_reports_dashboards/lex_implementation_reports_dashboards_report_formats" rel="nofollow noopener" target="_blank">Trailhead unit on report formats</a>. Salesforce also offers joined reports, which show blocks from more than one report type in one view. Trailhead notes that joined reports can't be used as a dashboard source, so keep them for analysis, not dashboards.</p>
 
<p className="hsc-kicker">
How To
</p>
 
<h2 id="build-report">How Do You Build a Report in Salesforce?</h2>
 
<p>Open the Reports tab, click New Report, choose a report type, then add columns, groups and filters in the report builder and click Run. Save it to a folder the right people can see.</p>
 
<p>Here is an example: a report of open opportunities this quarter, grouped by stage.</p>
 
<ol type="1"> <li><strong>Start from the Reports tab</strong> and click New Report.</li> <li><strong>Choose the report type.</strong> For this example, Opportunities. Trailhead notes that the report type decides "the records and fields you're able to see in your report".</li> <li><strong>Set the standard filters.</strong> Show Me: All Opportunities (or My Team's). Close Date: Current FQ.</li> <li><strong>Add field filters.</strong> Stage not equal to Closed Won or Closed Lost. Trailhead warns that "not equals" filters can make a report slow, so use "equals" with the open stages if your report is large.</li> <li><strong>Pick the columns.</strong> Opportunity Name, Account Name, Amount, Close Date, Owner. Remove the rest.</li> <li><strong>Group rows by Stage.</strong> This turns it into a summary report with subtotals.</li> <li><strong>Add a chart</strong> if people will read the report on its own.</li> <li><strong>Run and check.</strong> Compare the total with a number you already trust before anyone else sees it.</li> <li><strong>Save with a clear name and description</strong> in a shared folder, for example "Open Pipeline This Quarter by Stage".</li> </ol>
 
<div className="hsc-callout"> <p><strong>Reports nobody trusts?</strong> Saasverse can review your report types, filters and dashboards and rebuild the ones your team uses every week. If you need someone on it every week, you can <a href="https://www.saasverse.in/hire-salesforce-admin">hire a Salesforce admin</a> from our team. We sign an NDA before we access your org and reply within 24 hours.</p> </div>
 
<p className="hsc-kicker">
Dashboards
</p>
 
<h2 id="build-dashboard">How Do You Build a Dashboard From Your Reports?</h2>
 
<p>Build and test the source reports first. Then create a dashboard in a shared folder, add one widget per report, choose a chart type that fits the question, add a filter if viewers need one, and save.</p>
 
<ol type="1"> <li><strong>List the questions</strong> the dashboard must answer, one per widget. Five to eight questions is usually enough for one screen.</li> <li><strong>Build or find one report per question.</strong> Use summary or matrix reports, or tabular reports with a row limit.</li> <li><strong>Create the dashboard</strong> from the Dashboards tab and save it to the right folder.</li> <li><strong>Add widgets</strong> with + Widget. Trailhead says each widget "shows rich text, an image, or data from one report."</li> <li><strong>Pick the chart type.</strong> Use a metric for one key number, a gauge for one number against a target range, bars or lines for comparisons and trends, and a table for a short list.</li> <li><strong>Add a filter</strong> with + Filter if viewers need to switch region, team or product without separate dashboards.</li> <li><strong>Set who the dashboard runs as</strong> (see the next section), then save and check it as a user from each audience.</li> </ol>
 
<p>A dashboard is only as accurate as the reports under it. If a widget shows a strange number, open its source report first. Fixing the report fixes the widget.</p>
 
<p className="hsc-kicker">
Access
</p>
 
<h2 id="access">Who Sees What: Folders, Running Users and Dynamic Dashboards</h2>
 
<p>Folders control who can open a report or dashboard. The running user controls which records a dashboard shows. A dynamic dashboard shows each viewer only the records they can see themselves.</p>
 
<p>Trailhead explains that "each dashboard has a running user, whose security settings determine which data to display in a dashboard." If the running user is a sales director, everyone who opens that dashboard sees the director's numbers, even reps who can't open those records directly. That is useful for a team-wide view and risky for anything sensitive.</p>
 
<p>A dynamic dashboard avoids this. In the dashboard properties, set View Dashboard As to the dashboard viewer, so the running user is always the person who is logged in. Two rules to remember: you can't save a dynamic dashboard in a private folder, and each viewer's numbers will differ, which is the point.</p>
 
<p>Folders can be public, hidden or shared. Keep a small number of shared folders by team (Sales, Service, Leadership) instead of letting reports pile up in private folders nobody else can find.</p>
 
<p className="hsc-kicker">
Troubleshooting
</p>
 
<h2 id="numbers">Why Don't My Salesforce Report Numbers Match?</h2>
 
<p>Numbers usually differ because two reports use different report types, filters or date fields, or because the reader and the dashboard's running user see different records. Check those four things before you blame the data.</p>
 
<div className="hsc-tableWrap">
  <table>
    <thead>
      <tr className="header">
        <th>What you see</th>
        <th>Likely cause</th>
        <th>What to check</th>
      </tr>
    </thead>
    <tbody>
      <tr className="odd">
        <td>Account count lower than expected</td>
        <td>Report type needs a related record (Accounts with Opportunities)</td>
        <td>Use a report type where the related object is optional</td>
      </tr>
      <tr className="even">
        <td>Two pipeline totals that differ</td>
        <td>Different Close Date ranges or "Show Me" filters</td>
        <td>Open both reports and compare every filter</td>
      </tr>
      <tr className="odd">
        <td>Dashboard shows more than the rep sees</td>
        <td>Dashboard runs as a senior user</td>
        <td>Make it dynamic, or move it to a restricted folder</td>
      </tr>
      <tr className="even">
        <td>Totals change after a data import</td>
        <td>Duplicate records counted twice</td>
        <td>Run a duplicate check before trusting the totals</td>
      </tr>
      <tr className="odd">
        <td>Report times out</td>
        <td>Too many rows or "not equals" filters</td>
        <td>Narrow the date range and use "equals" filters</td>
      </tr>
    </tbody>
  </table>
</div>
 
<p>Duplicates deserve their own mention. If the same customer exists three times, every count, sum and win rate is off. Our guide to <a href="https://www.saasverse.in/blogs/salesforce-duplicate-management">Salesforce duplicate management</a> shows how to find and merge them. And when someone asks who changed a value that moved a report, <a href="https://www.saasverse.in/blogs/salesforce-field-history-tracking">Salesforce field history tracking</a> is how you find out.</p>
 
<p className="hsc-kicker">
Checklist
</p>
 
<h2 id="checklist">Salesforce Reports and Dashboards Checklist</h2>
 
<p>Use this list before you share a report or dashboard with a team.</p>
 
<ul className="hsc-checklist"> <li>
The report type includes every record you expect, including parents with no related records
</li> <li>
Every filter is visible in the report name or description, not hidden in the builder
</li> <li>
The date field matches the question (Close Date, Created Date or Last Modified Date)
</li> <li>
Totals were checked against one number the team already trusts
</li> <li>
The report and dashboard sit in a shared folder, not a private one
</li> <li>
The dashboard's running user is a deliberate choice, or the dashboard is dynamic
</li> <li>
Each widget answers one question and has a clear title
</li> <li>
Old reports nobody has run in months are listed for clean-up
</li> </ul>
 
<p className="hsc-kicker">
Why Saasverse
</p>
 
<h2 id="why-saasverse">Why Saasverse for Salesforce Reporting?</h2>
 
<ul> <li>Salesforce Partner with Navigator Expert status</li> <li>50+ certified people across admin, developer, consultant and architect roles</li> <li>120+ projects for 41 clients in 19 countries</li> <li>ISO 27001 and Cyber Essentials Plus certified</li> <li>Offices in Jaipur and Boston, rated 5.0 on Clutch</li> </ul>
 
<p>We start with the questions your team asks every week, then fix report types, filters and folders before building new dashboards.</p>
 
<h2 id="conclusion">Conclusion: Fix the Reports and the Dashboards Follow</h2>
 
<p>Salesforce reports and dashboards work well when each part does its job. Choose a report type that includes every record you need, pick the format that matches the question, keep filters visible, and build dashboards only from reports you have checked. Decide on purpose who each dashboard runs as, and use dynamic dashboards when people should see only their own records. If your team has stopped trusting its numbers, <a href="https://www.saasverse.in/contact-us">talk to Saasverse about your Salesforce reports</a>. We reply within 24 hours.</p>
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 

<section id="faq"><h2>Frequently Asked Questions</h2><div className="hsc-faq">{faqs.map(([question, answer]) => <details key={question}><summary><h3>{question}</h3></summary><p>{answer}</p></details>)}</div></section>

<div className="hsc-authorBox" id="author"><div> <p className="hsc-authorLabel">
About the author
</p> <p className="hsc-authorName"> <strong>Poorvi Tailang</strong> </p> <p className="hsc-authorRole">
Salesforce Developer, Saasverse
</p> <p>
Poorvi is a Salesforce Developer who builds CRM solutions, enterprise integrations and custom applications. She works with newer Salesforce technology such as Agentforce and Einstein AI, and writes about platform updates and development practice.
</p>  </div> </div>
 


      </article>
    </div>
    <BlogSlider />
    <CTASection />
  </div>;
}
