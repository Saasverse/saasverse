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
const URL_PATH = "https://www.saasverse.in/blogs/what-is-salesforce-data-360-blog";
const TITLE = "What Is Salesforce Data 360 (Formerly Data Cloud)? How It Works and When You Need It";
const DESCRIPTION = "Learn what Salesforce Data 360, formerly Data Cloud, is, how it unifies customer data, works with Agentforce, how pricing works and how to get started.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL_PATH, type: "article", siteName: "Saasverse", images: [{ url: "/images/blogs/salesforce-data-360.webp", width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/blogs/salesforce-data-360.webp"] },
};

const toc = [
  { id: "what-is", label: "What is Salesforce Data 360?" },
  { id: "name", label: "Is Data 360 the same as Data Cloud?" },
  { id: "how-it-works", label: "How does Data 360 work?" },
  { id: "comparison", label: "Data 360 vs CRM vs data warehouse" },
  { id: "agentforce", label: "How does Data 360 work with Agentforce?" },
  { id: "pricing", label: "How is Data 360 priced?" },
  { id: "getting-started", label: "How to start with Data 360" },
  { id: "checklist", label: "Data 360 readiness checklist" },
  { id: "why-saasverse", label: "Why Saasverse?" },
  { id: "conclusion", label: "Conclusion" },
  { id: "faq", label: "Frequently asked questions" },
];

const faqs: [string, string][] = [
  ["What is Salesforce Data 360?", "Salesforce Data 360 is the data platform that brings customer data from many systems into Salesforce, maps it to one model and merges it into single profiles. Salesforce calls it the real-time data engine that powers the entire Salesforce platform. Sales, Service, Marketing Cloud and Agentforce can then use the unified data."],
  ["Is Data Cloud now called Data 360?", "Yes. Salesforce states that Data 360 is the official new name for what was previously called Data Cloud. The product does the same job under the new name. Older Trailhead modules, blogs and some Salesforce pages still say Data Cloud, so search for both names when you look for help or documentation."],
  ["Is Salesforce Data 360 a customer data platform (CDP)?", "Yes, Data 360 does the work of a customer data platform: it collects data, resolves identities into profiles and builds segments for activation. Salesforce's Data 360 page says Gartner named Salesforce a Leader in Customer Data Platforms for the second year in a row. It also feeds data to Salesforce apps and agents."],
  ["What is zero copy in Data 360?", "Zero copy lets Data 360 use data that stays in your data warehouse instead of copying it into Salesforce. Salesforce names Snowflake, Databricks, Google BigQuery and AWS (S3, Redshift) as zero copy platforms. It helps when your data team already keeps customer history in a warehouse and you want to avoid duplicate pipelines."],
  ["Do I need Data 360 to use Agentforce?", "Not always. Agents can work with your Salesforce CRM data and knowledge without it. Data 360 matters when an agent needs data from outside your CRM, such as orders, usage or files. Salesforce calls Data 360 the essential data foundation for Agentforce, so check which data your first agent really needs."],
  ["How is Data 360 priced?", "Data 360 uses consumption-based pricing built around consumption credits, data storage and premium add-ons. You pay for the processing you run and the data you keep rather than per user. Costs rise with the number of sources, refresh frequency and segments, so estimate usage for your first use case before signing."],
  ["How long does it take to set up Data 360?", "It depends on the number of sources and the state of your data. A single use case with clean Salesforce data and standard connectors is far quicker than one with several outside systems and many duplicates. Data clean-up and identity rules usually take longer than the connector setup itself."],
  ["What data can I bring into Data 360?", "You can bring in Salesforce CRM data, data from MuleSoft, databases and third-party apps through 200+ connectors, and warehouse data through zero copy. Salesforce also says Data 360 handles unstructured files such as PDFs, call logs and wikis. Bring in only the data a named use case needs."],
];

function DataTable({ caption, head, rows }: { caption: string; head: string[]; rows: string[][] }) {
  return (
    <div className="hsc-tableWrap" role="region" aria-label={caption} tabIndex={0}>
      <table><caption className="hsc-srOnly">{caption}</caption>
        <thead><tr>{head.map((item) => <th key={item} scope="col">{item}</th>)}</tr></thead>
        <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function Page() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "BlogPosting", headline: TITLE, description: DESCRIPTION, mainEntityOfPage: { "@type": "WebPage", "@id": URL_PATH }, image: ["https://www.saasverse.in/images/blogs/salesforce-data-360.webp"], author: { "@type": "Person", name: "Poorvi Tailang", jobTitle: "Salesforce Developer", worksFor: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" } }, publisher: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" }, datePublished: "2026-12-23", dateModified: "2026-12-23", inLanguage: "en-US", keywords: "Salesforce Data 360, Salesforce Data Cloud, customer data platform, Agentforce, zero copy" },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.saasverse.in/" }, { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.saasverse.in/blogs" }, { "@type": "ListItem", position: 3, name: "Salesforce Data 360", item: URL_PATH }] },
  ];

  return (
    <div className={`hsc-page ${display.variable} ${text.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBanner image="/images/banner/banner002.webp" title="What Is Salesforce Data 360 (Formerly Data Cloud)?" description="Learn how Salesforce Data 360 unifies customer data, supports Agentforce, connects your systems and helps teams act on a complete customer profile." />
      <div className="hsc-layout">
        <aside className="hsc-toc" aria-label="In this guide"><p className="hsc-tocTitle">In this guide</p><ol>{toc.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ol></aside>
        <article className="hsc-article">
          <p className="text-base leading-7 text-gray-600 mb-6">Salesforce Data 360, formerly called Data Cloud, is the Salesforce product that brings customer data from many systems into one place, matches it into single customer profiles and makes it usable inside Sales, Service, Marketing Cloud and Agentforce. Salesforce describes it as "the real-time data engine that powers the entire Salesforce platform."</p>
          <p>If your customer's orders live in one system, their support tickets in another and their website activity somewhere else, you already know the problem Data 360 is built for. This guide explains what Salesforce Data Cloud (now Data 360) is, how it works step by step, how it differs from your CRM and a data warehouse, why Agentforce depends on it, and how to start without paying for data you never use.</p>
          <div className="hsc-takeaways"><h2>Key Takeaways</h2><p className="text-sm text-gray-500">Checked 23 December 2026</p><ul>
            <li>Salesforce Data 360 is the official new name for what was previously called Data Cloud.</li>
            <li>Data 360 offers 200+ connectors and zero copy access to Snowflake, Databricks, Google BigQuery and AWS (S3, Redshift).</li>
            <li>Identity resolution matches customers across devices, channels and anonymous sessions into single profiles.</li>
            <li>Pricing is consumption-based, built around consumption credits, data storage and premium add-ons.</li>
          </ul></div>
          <ul className="hsc-stats"><li><strong>200+</strong><span>Connectors to bring data into Data 360</span></li><li><strong>4</strong><span>Zero copy platforms named by Salesforce</span></li><li><strong>3 parts</strong><span>Consumption credits, storage and add-ons</span></li></ul>

          <section id="what-is"><span className="hsc-kicker">The Basics</span><h2>What Is Salesforce Data 360?</h2>
            <p>Data 360 is a data platform inside Salesforce that collects data from your systems, maps it to one shared model, merges records that belong to the same person or company, and makes the result available to your Salesforce apps, reports and AI agents in close to real time.</p>
            <p>Think of what a normal Salesforce org holds: accounts, contacts, opportunities and cases that people type in or sync. Data 360 sits next to that and pulls in the data your CRM was never meant to store in bulk, such as website clicks, app events, order history, product usage and files. The Salesforce Data 360 product page says it can take "structured records and unstructured files", naming PDFs, call logs and wikis as examples.</p>
            <p>The point is not to store more data for its own sake. It is to answer simple questions that are hard today: which customers bought twice but never opened a support case, which accounts have a renewal due and low product usage, and what an agent should know before it replies to a customer.</p>
          </section>

          <section id="name"><span className="hsc-kicker">The Name</span><h2>Is Data 360 the Same as Data Cloud?</h2>
            <p>Yes. Data 360 is the new name for Data Cloud, and the product does the same job. Salesforce states that "Salesforce Data 360 is the official new name for what was previously called Data Cloud."</p>
            <p>You will still see "Data Cloud" in older Trailhead modules, partner blogs, job titles and some Salesforce pages. Salesforce's own explainer, <em>What Is a Data Cloud?</em>, uses both names and calls Data 360 "an activation engine for your enterprise data, native to Salesforce." When you search for help, try both names. When you talk to Salesforce about licences, use Data 360.</p>
          </section>

          <section id="how-it-works"><span className="hsc-kicker">How It Works</span><h2>How Does Data 360 Work?</h2>
            <p>Data 360 works in five stages: connect your data sources, map the data to a standard model, resolve identities into single profiles, build insights and segments, then act on the result in Salesforce apps, marketing and agents.</p>
            <div className="hsc-steps">
              <div className="hsc-step"><h3>Connect</h3><p>Bring in data with connectors for Salesforce clouds, MuleSoft, databases and third-party apps. For data that already sits in a warehouse, zero copy access reads it in place from Snowflake, Databricks, Google BigQuery or AWS without copying it across.</p></div>
              <div className="hsc-step"><h3>Harmonize</h3><p>Map each source to the Customer 360 Data Model, using data model objects (DMOs). An "email" field from your shop and a "contact_email" field from your app end up in the same place.</p></div>
              <div className="hsc-step"><h3>Unify</h3><p>Identity resolution rules match records into one profile. Salesforce says it can "match and resolve customer identities across devices, channels, and anonymous sessions."</p></div>
              <div className="hsc-step"><h3>Analyze</h3><p>Build calculated insights and segments. Salesforce names examples such as Propensity to Buy, Customer Lifetime Value and Engagement Scores, built with your own models or a low-code insights builder.</p></div>
              <div className="hsc-step"><h3>Act</h3><p>Use the profiles and insights in Sales, Service and Marketing Cloud, send segments to activation targets, and give Agentforce the context it needs.</p></div>
            </div>
            <p>Step 3 is where most of the value, and most of the risk, sits. If your source data is full of duplicates and old email addresses, identity resolution merges the wrong people or misses the right ones. Our guide to <Link href="/blogs/salesforce-duplicate-management">Salesforce duplicate management</Link> covers the clean-up habits that make matching rules work, in your CRM and in Data 360.</p>
          </section>

          <section id="comparison"><span className="hsc-kicker">Comparison</span><h2>Data 360 vs CRM vs Data Warehouse: What Is the Difference?</h2>
            <p>Your CRM is where people work with records. A data warehouse is where analysts store and query large volumes of history. Data 360 sits between them: it unifies customer data from many sources and pushes it back into the places where people and agents act.</p>
            <DataTable caption="Salesforce CRM vs Data 360 vs data warehouse comparison" head={["Question", "Salesforce CRM (Sales or Service Cloud)", "Data 360", "Data warehouse (for example Snowflake)"]} rows={[["Main job", "Daily work on accounts, deals and cases", "Unify customer data and make it usable in Salesforce", "Store and analyze large volumes of business data"],["Typical data", "Records people create and update", "CRM data plus web, app, commerce and file data", "Almost any data the business produces"],["Who uses it", "Sales reps, service agents, admins", "Admins, marketers, data teams, AI agents", "Analysts and data engineers"],["Single customer profile", "One record per object, duplicates possible", "Yes, through identity resolution", "Only if your team builds it"],["Acts on data inside Salesforce", "Yes", "Yes, through segments, insights and agents", "Not directly"],["Pricing basis", "Per user licences", "Consumption credits, storage and add-ons", "Usually compute and storage"]]} />
            <p>You don't have to pick one. Zero copy lets Data 360 use warehouse data without moving it, and the CRM stays the place where your team works.</p>
            <aside className="hsc-callout"><p>Not sure whether you need Data 360 yet? Saasverse reviews your data sources, your use cases and your org before you buy. See our <Link href="/salesforce-ai-agentforce-consulting">Salesforce AI and Agentforce consulting</Link>. We sign an NDA before we access your org and reply within 24 hours.</p></aside>
          </section>

          <section id="agentforce"><span className="hsc-kicker">Agentforce</span><h2>How Does Data 360 Work With Agentforce?</h2>
            <p>Agentforce agents answer and act using the data they can reach, and Data 360 is how they reach data beyond your CRM. Salesforce calls Data 360 "the essential data foundation for Agentforce."</p>
            <p>An agent that only sees the case record will give a generic reply. An agent that can see the customer's recent orders, product usage and the right help article can give a specific one. Salesforce's Agentforce page says agents use "trusted business data, including Salesforce CRM data, external data from Data 360, and more." Unstructured content such as PDFs and call logs can also be brought in to ground answers.</p>
            <p>This is why many Agentforce projects stall at the data step rather than the agent step. If you are still learning how agents are built, read our explainer on <Link href="/blogs/what-is-agentforce">what Agentforce is and how Salesforce AI agents work</Link> first, then decide which data the first agent really needs.</p>
          </section>

          <section id="pricing"><span className="hsc-kicker">Pricing</span><h2>How Is Data 360 Priced?</h2>
            <p>Data 360 uses consumption-based pricing. Salesforce says it is "centered around: 1) Consumption Credits, 2) Data Storage, and 3) Premium Add-ons," so you pay for the data processing you run, the data you store and the extra features you add.</p>
            <p>In practice, cost follows behaviour. Every source you connect, every refresh you schedule and every segment you rebuild uses credits. Teams that connect everything "just in case" and refresh it all hourly pay for data nobody looks at. Teams that start with one use case, a few sources and sensible refresh times keep costs predictable. Ask your Salesforce account team for current rates and run your own estimate against the sources you plan to connect.</p>
          </section>

          <section id="getting-started"><span className="hsc-kicker">Step by Step</span><h2>How to Start With Data 360</h2>
            <p>Start with one business question, list the data that answers it, clean the sources, connect only those, set identity rules, test the profiles, then use the result in one app or agent before adding more.</p>
            <div className="hsc-steps">
              <div className="hsc-step"><h3>Write down one use case</h3><p>For example: "service agents should see a customer's last three orders on the case page."</p></div>
              <div className="hsc-step"><h3>List the data it needs</h3><p>Name each source system, object and field. Mark which data already sits in Salesforce.</p></div>
              <div className="hsc-step"><h3>Check data quality</h3><p>Look for duplicates, missing emails and old addresses in each source before you connect anything.</p></div>
              <div className="hsc-step"><h3>Decide copy or zero copy</h3><p>If the data already lives in Snowflake, Databricks, BigQuery or AWS, check whether zero copy access suits it.</p></div>
              <div className="hsc-step"><h3>Connect the sources</h3><p>Use the standard connectors first. Plan custom integration work only where no connector fits.</p></div>
              <div className="hsc-step"><h3>Map to the data model</h3><p>Map each field to the right data model object and agree on field meanings with the business.</p></div>
              <div className="hsc-step"><h3>Set identity resolution rules</h3><p>Start strict (exact email or customer ID), test, then loosen only where you can see the matches are right.</p></div>
              <div className="hsc-step"><h3>Test with real records</h3><p>Pick 20 customers your team knows well and check their unified profiles by hand.</p></div>
              <div className="hsc-step"><h3>Use it in one place</h3><p>Show the data on one page, in one segment or in one agent, then measure whether it helped before adding sources.</p></div>
            </div>
            <p>Most of these steps are integration work. If your systems don't yet talk to Salesforce cleanly, our <Link href="/salesforce-integration-services">Salesforce integration services</Link> team can connect them before Data 360 goes lives.</p>
          </section>

          <section id="checklist"><span className="hsc-kicker">Checklist</span><h2>Data 360 Readiness Checklist</h2><p>Use this before you sign for Data 360 or connect your first source.</p>
            <ul className="hsc-checklist"><li>One written use case with a named owner and a way to measure it.</li><li>A list of source systems, objects and fields for that use case.</li><li>Duplicate and data quality check done on each source.</li><li>Decision made on copy or zero copy for warehouse data.</li><li>Identity resolution rules agreed with sales, service and marketing.</li><li>Consent and data protection rules checked for each data type.</li><li>Refresh times set by need, not by default.</li><li>A test plan using known customers before anyone relies on the profiles.</li></ul>
          </section>

          <section id="why-saasverse"><span className="hsc-kicker">Why Saasverse</span><h2>Why Saasverse for Salesforce Data and AI Projects?</h2><ul className="hsc-plainList"><li>Salesforce Partner with Navigator Expert status</li><li>50+ certified people across developer, admin, consultant and architect roles</li><li>120+ projects for 41 clients in 19 countries</li><li>ISO 27001 and Cyber Essentials Plus certified</li><li>Offices in Jaipur and Boston, rated 5.0 on Clutch</li></ul>
            <p>We start with the use case and the source data, not the licence. If the data isn't ready, we tell you before you pay to store it.</p>
          </section>

          <section id="conclusion"><h2>Conclusion: Start With One Question, Not All Your Data</h2><p>Salesforce Data 360, formerly Data Cloud, connects your customer data, maps it to one model, merges it into single profiles and puts it to work in Sales, Service, Marketing Cloud and Agentforce. It is priced on consumption, so the cost follows what you connect and how often you refresh it. Start with one use case, clean the sources first, test the profiles with customers you know, and grow from there. If you want a second opinion before you buy or build, talk to Saasverse about Data 360. We reply within 24 hours.</p>
            <div className="hsc-cta"><h3 className="text-xl md:text-2xl font-bold mb-3">Need Help With Salesforce Data 360?</h3><p className="text-gray-200">Talk to our Salesforce team about customer data, integrations and Agentforce readiness.</p><Link href="/contact-us" className="hsc-button">Book a Free Consultation</Link></div>
          </section>

          <section id="faq"><h2>Frequently Asked Questions</h2><div className="hsc-faq">{faqs.map(([question, answer]) => <details key={question}><summary><h3>{question}</h3></summary><p>{answer}</p></details>)}</div></section>
          <section className="py-12 md:py-16" id="author"><div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8"><div className="text-center md:text-left"><span className="text-sm font-semibold uppercase tracking-wider text-blue-700">About the Author</span><h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2 mb-3">Poorvi Tailang</h2><p className="text-gray-600 text-base leading-7">Poorvi is a Salesforce Developer who builds CRM solutions, enterprise integrations and custom applications. She writes about Salesforce setup, automation, data and development practice.</p></div></div></section>
        </article>
      </div>
      <BlogSlider />
      <CTASection />
    </div>
  );
}
