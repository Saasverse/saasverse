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
const URL_PATH = "https://www.saasverse.in/blogs/salesforce-soql";
const TITLE = "Salesforce SOQL: What It Is and How to Write Queries";
const DESCRIPTION = "Learn what Salesforce SOQL is, how to write SELECT and relationship queries, how SOQL differs from SQL and SOSL, and the query limits to plan for in Apex.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL_PATH, type: "article", siteName: "Saasverse", images: [{ url: "/images/blogs/salesforce-soql.webp", width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/blogs/salesforce-soql.webp"] },
};

const toc = [
  { id: "what-is", label: "What is SOQL in Salesforce?" },
  { id: "syntax", label: "How is a SOQL query built?" },
  { id: "comparison", label: "SOQL vs SQL vs SOSL" },
  { id: "relationships", label: "How do relationship queries work?" },
  { id: "first-query", label: "How to write your first SOQL query" },
  { id: "limits", label: "SOQL limits in Apex" },
  { id: "checklist", label: "SOQL checklist" },
  { id: "why-saasverse", label: "Why Saasverse?" },
  { id: "conclusion", label: "Conclusion" },
  { id: "faq", label: "Frequently asked questions" },
];

const faqs: [string, string][] = [
  ["What is SOQL in Salesforce?", "SOQL, or Salesforce Object Query Language, is the language used to read records from a Salesforce org. It works like the SELECT statement in SQL but is built for Salesforce objects and relationships. You can run it in Apex, Visualforce, the SOAP and REST APIs, the Salesforce CLI and VS Code."],
  ["Is SOQL the same as SQL?", "No. SOQL looks like SQL's SELECT statement, but it only reads data and works on Salesforce objects. It has no SELECT *, no arbitrary joins and no calculation expressions. Related records are read through existing relationships using dot notation or subqueries, and data is changed with DML or API calls instead."],
  ["What is the difference between SOQL and SOSL?", "SOQL reads records from one object and its related objects when you know where the data lives. SOSL searches for text across several objects and fields at once, like a global search. In Apex you can run 100 SOQL queries per synchronous transaction but only 20 SOSL queries."],
  ["How do I select all fields in SOQL?", "SOQL has no SELECT *. From API version 51.0 you can use FIELDS(ALL), FIELDS(STANDARD) or FIELDS(CUSTOM). FIELDS(ALL) and FIELDS(CUSTOM) work in the CLI and APIs only when rows are limited, for example LIMIT 200, and Apex supports only FIELDS(STANDARD). Listing the fields you need is still faster."],
  ["How many SOQL queries can Apex run?", "Apex can run 100 SOQL queries in a synchronous transaction and 200 in an asynchronous one, retrieving up to 50,000 records in total. Going over the limit throws an exception that can't be caught. The common cause is a query inside a loop, so query once and store results in a map."],
  ["How do you query related objects in SOQL?", "Use dot notation to read parent fields, such as Account.Name from Contact, and a subquery in brackets to read child records, such as contacts under each account. For custom relationships, replace __c with __r. One query can have up to 55 child-to-parent and 20 parent-to-child relationships."],
  ["Where can I run a SOQL query?", "You can run SOQL in Apex code, Visualforce controllers, the SOAP API query() call, the REST API query resource, the Salesforce CLI and the Salesforce extension for VS Code. Many admins also test queries in the Developer Console's Query Editor. Test in a sandbox before using a query in production code."],
  ["Does SOQL respect user permissions?", "Not by default in Apex, which runs in system mode and can return records and fields the user can't normally see. Add WITH USER_MODE to apply the user's sharing, object and field permissions. Salesforce recommends it over WITH SECURITY_ENFORCED because it has fewer limitations. API queries run as the connected user."],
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
    { "@context": "https://schema.org", "@type": "BlogPosting", headline: "Salesforce SOQL: What It Is, How to Write Queries and the Limits to Plan For", description: DESCRIPTION, mainEntityOfPage: { "@type": "WebPage", "@id": URL_PATH }, image: ["https://www.saasverse.in/images/blogs/salesforce-soql.webp"], author: { "@type": "Person", name: "Poorvi Tailang", jobTitle: "Salesforce Developer", worksFor: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" } }, publisher: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" }, datePublished: "2026-12-22", dateModified: "2026-12-22", inLanguage: "en-US", keywords: "salesforce soql, soql query, soql vs sql, soql vs sosl, soql limits" },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.saasverse.in/" }, { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.saasverse.in/blogs" }, { "@type": "ListItem", position: 3, name: "Salesforce SOQL", item: URL_PATH }] },
  ];

  return (
    <div className={`hsc-page ${display.variable} ${text.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBanner image="/images/banner/banner002.webp" title="Salesforce SOQL: What It Is and How to Write Queries" description="Learn what Salesforce SOQL is, how to write SELECT and relationship queries, and the Apex limits to plan for." />
      <div className="hsc-layout">
        <aside className="hsc-toc" aria-label="In this guide"><p className="hsc-tocTitle">In this guide</p><ol>{toc.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ol></aside>
        <article className="hsc-article">
          <p className="text-base leading-7 text-gray-600 mb-6">Salesforce SOQL (Salesforce Object Query Language) is the language you use to read records from your Salesforce org. It looks like the SELECT statement in SQL: you name an object, list the fields you want and add conditions. Admins, developers and integrations all use it, from Apex code to the REST API.</p>
          <p>If you have ever exported records with Data Loader, written a trigger or built a report that "almost" gives you the right list, you have already met SOQL or its results. This guide explains what Salesforce SOQL is, how a query is built, how it differs from SQL and SOSL, how to query related objects, and which limits catch teams out when SOQL runs inside Apex.</p>
          <div className="hsc-takeaways"><h2>Key Takeaways</h2><p className="text-sm text-gray-500">Checked 22 December 2026</p><ul>
            <li>Salesforce describes SOQL as similar to SQL's SELECT statement but designed specifically for Salesforce data.</li>
            <li>SOQL has no SELECT *. Use FIELDS(ALL), FIELDS(STANDARD) or FIELDS(CUSTOM), available from API version 51.0. Apex supports only FIELDS(STANDARD).</li>
            <li>Apex allows 100 SOQL queries per synchronous transaction (200 asynchronous) and 50,000 records retrieved in total.</li>
            <li>Salesforce recommends WITH USER_MODE over WITH SECURITY_ENFORCED to enforce field and object security in queries.</li>
          </ul></div>
          <ul className="hsc-stats"><li><strong>100</strong><span>SOQL queries per synchronous Apex transaction</span></li><li><strong>50,000</strong><span>Records retrieved by SOQL per Apex transaction</span></li><li><strong>5 levels</strong><span>Child-to-parent relationship depth per query</span></li></ul>

          <section id="what-is"><span className="hsc-kicker">The Basics</span><h2>What Is SOQL in Salesforce?</h2>
            <p>SOQL is Salesforce's query language for reading records from one object at a time, plus its related objects. You tell it the object, the fields and the conditions, and it returns the matching rows. It only reads data. Creating, updating and deleting records is done with DML in Apex or with API calls.</p>
           <p>
  The{" "}
  <a
    href="https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql.htm"
    target="_blank"
    rel="noopener noreferrer"
  >
    Salesforce SOQL and SOSL Reference
  </a>{" "}
  lists where you can run SOQL: the queryString parameter of a SOAP API
  query() call, the q parameter of a REST API query request, Apex
  statements, Visualforce controllers and getter methods, the Salesforce
  CLI, and the Salesforce extension for Visual Studio Code.
</p>
            <p>The same reference is clear about what SOQL can't do: you can't use it to perform arbitrary join operations, use wildcards in field lists, or use calculation expressions. That explains most of the surprises people coming from SQL run into.</p>
          </section>

          <section id="syntax"><span className="hsc-kicker">Syntax</span><h2>How Is a SOQL Query Built?</h2>
            <p>Every SOQL query needs a SELECT and a FROM. Everything else is optional: WHERE to filter, ORDER BY to sort, LIMIT to cap the number of rows, GROUP BY to summarize, and a few more clauses for special cases.</p>
            <p>Here is a simple query that returns technology accounts, sorted by name:</p>
            <pre className="hsc-code"><code>{`SELECT Id, Name, Industry\nFROM Account\nWHERE Industry = 'Technology'\nORDER BY Name\nLIMIT 50`}</code></pre>
            <p>The main clauses, in the order Salesforce documents them:</p>
            <ul className="hsc-plainList"><li><strong>SELECT</strong> the fields you need (or a subquery for child records).</li><li><strong>FROM</strong> one object, such as Account or a custom object like Invoice__c.</li><li><strong>WHERE</strong> conditions that filter the rows.</li><li><strong>WITH</strong> filters such as WITH USER_MODE or WITH DATA CATEGORY.</li><li><strong>GROUP BY and HAVING</strong> for counts and totals.</li><li><strong>ORDER BY</strong> for sorting; results have no guaranteed order without it.</li><li><strong>LIMIT and OFFSET</strong> for paging.</li><li><strong>FOR VIEW, FOR REFERENCE or FOR UPDATE</strong> for special cases such as locking records.</li></ul>
            <p>Two small rules save a lot of debugging. String comparisons in WHERE are case-insensitive, and a SOQL statement can't be longer than 100,000 characters by default.</p>
          </section>

          <section id="comparison"><span className="hsc-kicker">Comparison</span><h2>SOQL vs SQL vs SOSL: What Is the Difference?</h2>
            <p>SOQL reads records from one object and its relationships. SQL is the general database language with free joins across tables. SOSL is Salesforce's text search language for finding a word or phrase across several objects at once.</p>
            <DataTable caption="SOQL vs SQL vs SOSL comparison" head={["Question", "SOQL", "SQL", "SOSL"]} rows={[["Main job", "Read records from one object and related objects", "Read and change data in any database", "Search text across many objects"],["SELECT *", "No. Use FIELDS(ALL), FIELDS(STANDARD) or FIELDS(CUSTOM)", "Yes", "Not applicable"],["Joins", "Only through defined relationships", "Any join", "No joins"],["Changes data?", "No, read only", "Yes (INSERT, UPDATE, DELETE)", "No, read only"],["Best when", "You know which object holds the data", "You work outside Salesforce", "You don't know which object or field holds the text"],["Apex limit per transaction", "100 queries (sync), 50,000 records", "Not applicable", "20 queries, 2,000 records per query"]]} />
            <p>Salesforce's guidance on SOSL is to use it when you don't know which object or field the data resides in, for example a global search box. For almost everything else, such as lists, exports, triggers and integrations, SOQL is the right tool.</p>
          </section>

          <section id="relationships"><span className="hsc-kicker">Relationships</span><h2>How Do SOQL Relationship Queries Work?</h2>
            <p>Relationship queries let you read parent or child records in the same query. Go up to a parent with dot notation, and go down to children with a subquery in brackets. Salesforce calls them similar to SQL joins, but they only follow relationships that already exist between objects.</p>
            <p><strong>Child to parent (dot notation).</strong> Read the account name from each contact:</p>
            <pre className="hsc-code"><code>{`SELECT Id, LastName, Account.Name\nFROM Contact\nWHERE Account.Industry = 'Technology'`}</code></pre>
            <p><strong>Parent to child (subquery).</strong> Read each account with its contacts:</p>
            <pre className="hsc-code"><code>{`SELECT Name, (SELECT LastName, Email FROM Contacts)\nFROM Account\nLIMIT 10`}</code></pre>
            <p>For custom relationships, swap the __c at the end of the relationship name for __r. A lookup field Project__c becomes Project__r.Name in a query, and a child relationship might be Invoices__r.</p>
           <p>
  The{" "}
  <a
    href="https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-query-limits.html"
    target="_blank"
    rel="noopener noreferrer"
  >
    relationship query limitations page
  </a>{" "}
  sets the boundaries: no more than 55 child-to-parent and 20 parent-to-child
  relationships in one query, and no more than five levels in a child-to-parent
  path. From API version 58.0, parent-to-child queries can also go five levels
  deep (two levels on API 57.0 and earlier).
</p>
            <aside className="hsc-callout"><p><strong>Need help with slow queries or governor limit errors?</strong> Saasverse reviews Apex and SOQL and fixes what breaks first. See our <Link href="/salesforce-custom-development-services">Salesforce custom development services</Link>. We sign an NDA before accessing your org and reply within 24 hours.</p></aside>
          </section>

          <section id="first-query"><span className="hsc-kicker">Step by Step</span><h2>How to Write Your First SOQL Query</h2>
            <p>Start with a plain question, find the object and field API names, write SELECT and FROM, add filters and a LIMIT, then run it in a sandbox and check the results against a list view or report you trust.</p>
            <ol className="hsc-plainList"><li><strong>Write the question in plain words.</strong> For example: "open opportunities over 50,000 closing this quarter, with the account name".</li><li><strong>Find the API names.</strong> In Object Manager, open the object and note the Field Name column (Amount, StageName, CloseDate, Region__c).</li><li><strong>Write SELECT and FROM.</strong> List only the fields you need: <code>SELECT Id, Name, Amount, Account.Name FROM Opportunity</code>.</li><li><strong>Add WHERE conditions.</strong> <code>WHERE IsClosed = false AND Amount &gt; 50000</code>.</li><li><strong>Add ORDER BY and LIMIT.</strong> <code>ORDER BY CloseDate LIMIT 100</code>, so results are predictable and small while you test.</li><li><strong>Run it in a query tool.</strong> Use the Salesforce CLI, the Salesforce extension for VS Code, or the Query Editor in the Developer Console.</li><li><strong>Check the numbers.</strong> Compare the row count with a report or list view using the same filters. If they differ, look at record access and filters first.</li><li><strong>Move it into code or an integration.</strong> In Apex, use bind variables (:variableName) instead of joining strings, and add WITH USER_MODE when the user's access should apply.</li></ol>
            <p>Here is the same query in Apex:</p>
            <pre className="hsc-code"><code>{`Decimal minAmount = 50000;\nList<Opportunity> opps = [\n  SELECT Id, Name, Amount, Account.Name\n  FROM Opportunity\n  WHERE IsClosed = false AND Amount > :minAmount\n  WITH USER_MODE\n  ORDER BY CloseDate\n  LIMIT 100\n];`}</code></pre>
            <p>If you only need to pull records into a file, you may not need code at all. Our guide to <Link href="/blogs/salesforce-data-loader">Salesforce Data Loader</Link> shows how its export uses a query you can edit.</p>
          </section>

          <section id="limits"><span className="hsc-kicker">Limits</span><h2>What Are the SOQL Limits in Apex?</h2>
            <p>In one Apex transaction you can run 100 SOQL queries (200 in asynchronous Apex) and retrieve 50,000 records in total. Go over either and Salesforce throws an exception that your code can't catch, so the whole transaction fails.</p>
            <DataTable caption="Important SOQL and SOSL Apex governor limits" head={["Limit", "Synchronous Apex", "Asynchronous Apex"]} rows={[["SOQL queries issued", "100", "200"],["Records retrieved by SOQL", "50,000", "50,000"],["Records retrieved by Database.getQueryLocator", "10,000", "10,000"],["SOSL queries issued", "20", "20"],["Records per SOSL query", "Up to 2,000", "Up to 2,000"]]} />
            <p>Parent-child subqueries count as extra queries, with a limit of three times the number for top-level queries. The usual cause of "Too many SOQL queries: 101" is a query inside a loop. A trigger that handles 200 records and queries once per record hits the limit long before it finishes. Query once, outside the loop, and store the results in a map. A SOQL for loop also helps with large result sets, because it processes records in batches of 200.</p>
            <p>Security matters too. Apex runs in system mode by default, so a query can return records and fields the user can't normally see. Salesforce recommends WITH USER_MODE, which always applies sharing rules, over the older WITH SECURITY_ENFORCED. If you're planning new Apex, our post on <Link href="/blogs/salesforce-record-types">Salesforce record types</Link> shows a safe pattern for looking up record type IDs by developer name with SOQL.</p>
          </section>

          <section id="checklist"><span className="hsc-kicker">Checklist</span><h2>Salesforce SOQL Checklist</h2><p>Use this before a query goes into Apex, a flow action or an integration.</p>
            <ul className="hsc-checklist"><li>The query selects only the fields it needs, not FIELDS(ALL).</li><li>WHERE filters narrow the rows, and LIMIT caps them while testing.</li><li>ORDER BY is set wherever the order of results matters.</li><li>No query sits inside a for loop in Apex.</li><li>User input goes in through bind variables, never string joining.</li><li>WITH USER_MODE is used when the user's access should apply.</li><li>Custom relationships use __r and stay within the documented levels.</li><li>The query was tested in a sandbox with realistic data volumes.</li></ul>
          </section>

          <section id="why-saasverse"><span className="hsc-kicker">Why Saasverse</span><h2>Why Saasverse for Salesforce Development?</h2><ul className="hsc-plainList"><li>Salesforce Partner with Navigator Expert status</li><li>50+ certified people across developer, admin, consultant and architect roles</li><li>120+ projects for 41 clients in 19 countries</li><li>ISO 27001 and Cyber Essentials Plus certified</li><li>Offices in Jaipur and Boston, rated 5.0 on Clutch</li></ul>
            <p>When a trigger hits a governor limit or a report and an integration disagree, we read the queries first. If you need someone inside your team for a while, you can hire <Link href="/hire-salesforce-developers">Salesforce developers from Saasverse</Link> on project or time and materials terms.</p>
          </section>

          <section id="conclusion"><h2>Conclusion: Ask Small, Specific Questions of Your Data</h2><p>
  Salesforce SOQL is how your org, your code and your integrations read data.
  Keep each query focused: name one object, select only the fields you need,
  filter with WHERE, sort with ORDER BY and cap results with LIMIT. Use dot
  notation and subqueries for related records, use SOSL only for text search
  across objects, and respect the 100 query and 50,000 record limits in Apex.
  If your org is throwing limit errors or your numbers don't match,{" "}
  <a href="https://www.saasverse.in/contact-us">
    ask Saasverse for a SOQL and Apex review
  </a>
  . We reply within 24 hours.
</p>
            <div className="hsc-cta"><h3 className="text-xl md:text-2xl font-bold mb-3">Need Help With Salesforce SOQL and Apex?</h3><p className="text-gray-200">Talk to our Salesforce team about query performance, governor limits and secure Apex development.</p><Link href="/contact-us" className="hsc-button">Book a Free Consultation</Link></div>
          </section>

          <section id="faq"><h2>Frequently Asked Questions</h2><div className="hsc-faq">{faqs.map(([question, answer]) => <details key={question}><summary><h3>{question}</h3></summary><p>{answer}</p></details>)}</div></section>
          <section className="py-12 md:py-16" id="author"><div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8"><div className="text-center md:text-left"><span className="text-sm font-semibold uppercase tracking-wider text-blue-700">About the Author</span><h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2 mb-3">Poorvi Tailang</h2><p className="text-gray-600 text-base leading-7">Poorvi is a Salesforce Developer who builds CRM solutions, enterprise integrations and custom applications. She writes about Salesforce setup, automation and development practice.</p></div></div></section>
        </article>
      </div>
      <BlogSlider />
      <CTASection />
    </div>
  );
}
