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


.hsc-stats > div {
  background: var(--paper);
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
@media (min-width: 40rem) {
  .hsc-stats > div { padding: 1.25rem; }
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
const URL_PATH = "https://www.saasverse.in/blogs/salesforce-formula-fields";
const TITLE = "Salesforce Formula Fields: What They Are, How to Build Them and 8 Examples You Can Use";
const DESCRIPTION = "What are Salesforce formula fields? Learn how they calculate values, how to build one step by step, 8 example formulas and when to use roll-up summaries.";

export const metadata: Metadata = {
  title: "Salesforce Formula Fields: What They Are, How to Build Them and 8 Examples You Can Use",
  description: DESCRIPTION,
  alternates: { canonical: URL_PATH },
  openGraph: { title: "Salesforce Formula Fields: How They Work, 8 Examples", description: DESCRIPTION, url: URL_PATH, type: "article", siteName: "Saasverse", images: [{ url: "/images/blogs/salesforce-formula-fields.webp", width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: "summary_large_image", title: "Salesforce Formula Fields: How They Work, 8 Examples", description: DESCRIPTION, images: ["/images/blogs/salesforce-formula-fields.webp"] },
};

const toc = [
  { id: "what-is", label: "What is a formula field in Salesforce?" },
  { id: "compare", label: "Formula field vs roll-up summary vs flow" },
  { id: "functions", label: "Which functions do you use most?" },
  { id: "create", label: "How to create a formula field" },
  { id: "examples", label: "8 formula field examples" },
  { id: "dates", label: "Why are date formulas a day off?" },
  { id: "checklist", label: "Formula field checklist" },
  { id: "conclusion", label: "Conclusion" },
  { id: "faq", label: "FAQ" }
];

const faqs: [string, string][] = [
  ["What is a formula field\nin Salesforce?", "A formula field is a read-only custom field that calculates its value\nfrom other fields, functions and values. You choose a return type such\nas Number, Date, Text or Checkbox and write the formula once. Salesforce\nthen works out the result for every record and shows it on pages, list\nviews and reports."],
  ["Can users edit a formula\nfield?", "No. A formula field is calculated by Salesforce, so users can see the\nresult but can't type over it. To change the value, you change the\nfields the formula reads or edit the formula itself. If people need to\nenter or override a value, use a normal field, perhaps filled in by a\nflow."],
  ["What\nis the difference between a formula field and a roll-up summary\nfield?", "A formula field calculates from fields on one record, and can read\nparent records through relationships. A roll-up summary field sits on\nthe master record of a master-detail relationship and counts, sums or\nfinds the minimum or maximum of its child records. Use roll-ups for\ntotals of related records."],
  ["Can a formula\nfield reference another object?", "Yes. A cross-object formula can read fields on a parent record\nthrough a relationship, such as Account.AccountNumber on a Contact. It\nworks upward from child to parent. To calculate across child records\ninstead, such as counting open cases on an account, use a roll-up\nsummary field or a flow."],
  ["Should I\nuse ISBLANK or ISNULL in Salesforce formulas?", "Use ISBLANK. Salesforce's functions reference says you must use\nISBLANK instead of ISNULL in new formulas, because ISBLANK does the same\njob and also supports text fields. Older formulas that use ISNULL keep\nworking, so you don't need to rewrite them unless you are already\nchanging that formula."],
  ["Why does\nmy Salesforce date formula show the wrong day?", "Salesforce stores Date and Date/Time values in GMT and converts them\nto the user's time zone only on screen. When a formula turns a Date/Time\ninto a date or text, it uses GMT, so late evening times can move to the\nnext day. A formula can't read the user's time zone, so use Apex for\nexact conversions."],
  ["Do formula fields show up\nin reports?", "Yes. Once a formula field is created and the user has access to it,\nyou can add it to reports and list views like any other field.\nTrailhead's example adds a Days to Close formula as a report column. You\ncan filter and sort on the result, which makes formula fields useful for\ndata quality reports."],
  ["Who can create\nformula fields in Salesforce?", "Users with the Customize Application permission can create, change or\ndelete formula fields, and users with View Setup and Configuration can\nview their details. Salesforce lists formula fields as available in all\neditions. In most companies, admins build them, ideally in a sandbox\nfirst if other automation reads the same object."]
];

export default function Page() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "BlogPosting", headline: TITLE, description: DESCRIPTION, mainEntityOfPage: { "@type": "WebPage", "@id": URL_PATH }, image: ["https://www.saasverse.in/images/blogs/salesforce-objects.webp"], author: { "@type": "Person", name: "Poorvi Tailang", jobTitle: "Salesforce Developer", worksFor: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" } }, publisher: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" }, datePublished: "2026-12-29", dateModified: "2026-12-29", inLanguage: "en-US", keywords: "Salesforce formula fields, formula functions, roll-up summary, Salesforce flow, formula examples" },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.saasverse.in/" }, { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.saasverse.in/blogs" }, { "@type": "ListItem", position: 3, name: "Salesforce Formula Fields", item: URL_PATH }] },
  ];

  return (
    <div className={`hsc-page ${display.variable} ${text.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBanner image="/images/banner/banner002.webp" title="Salesforce Formula Fields: What They Are, How to Build Them and 8 Examples You Can Use" description="Learn what Salesforce formula fields do, how to build them, and eight practical formulas for everyday CRM work." />
      <div className="hsc-layout">
        <aside className="hsc-toc" aria-label="In this guide">
          <p className="hsc-tocTitle">In this guide</p>
          <ol>{toc.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ol>
        </aside>
        <article className="hsc-article">

<p>A Salesforce formula field is a custom field that calculates its own value from other fields, functions and values every time a record is viewed. Users don't type into it. You pick a return type such as Number, Date, Text or Checkbox, write the formula once, and Salesforce shows the result on records, list views and reports.</p>
<p>Most teams meet formula fields the day someone asks, "Can we see how many days are left before this deal closes?" That kind of number shouldn't live in a spreadsheet or a weekly export. This guide explains how Salesforce formula fields work, the functions you'll use most, how to build one step by step, eight example formulas, and when a roll-up summary or a flow is the better choice.</p>
<div className="hsc-takeaways"><p><strong>Key takeaways (checked 29 Dec 2026):</strong></p><ul><li> Formula fields calculate values using fields within a single record, while roll-up summary fields calculate values from a set of related records (Trailhead). </li><li> Roll-up summaries need a master-detail relationship and support COUNT, SUM, MIN and MAX (Trailhead). </li><li> Salesforce says to use ISBLANK instead of ISNULL in new formulas, because ISBLANK also supports text fields (Salesforce Developers). </li><li> Date and Date/Time values are stored in GMT, and a formula has no way to read a user's time zone (Salesforce Developers). </li></ul></div>
<div className="hsc-stats"><div className="stat"><strong>2</strong><span>formula editor modes: Simple and Advanced (Trailhead)</span></div><div className="stat"><strong>4</strong><span>roll-up summary types: COUNT, SUM, MIN, MAX (Trailhead)</span></div><div className="stat"><strong>GMT</strong><span>how Salesforce stores Date and Date/Time values (Salesforce Developers)</span></div></div>
<p className="hsc-kicker"> The Basics </p>
<h2 id={"what-is"}>What Is a Formula Field in Salesforce?</h2>
<p>A formula field is a read-only custom field whose value Salesforce works out from a formula you write. It updates on its own whenever the fields it depends on change, so nobody has to maintain it.</p>
<p>Salesforce's <a href={"https://trailhead.salesforce.com/content/learn/modules/point_click_business_logic/formula_fields"} target={"_blank"} rel={"nofollow noopener"}>Trailhead unit on formula fields</a> calls them "the powerful tool that gives you control of how your data is displayed." Its first example is a Days to Close field on opportunities, built with one line: <code>CloseDate - Today()</code>. The unit then adds that field as a column in an opportunities report, which is where formula fields earn their keep.</p>
<p>When you create one, you choose the type of data the formula returns. Common return types are Checkbox, Currency, Date, Date/Time, Number, Percent and Text. The return type decides how the result is shown, sorted and filtered.</p>
<p>A formula can also reach up to a parent record. On a Contact, the formula <code>Account.AccountNumber</code> shows the parent account's number without copying it. These are called cross-object formulas, and they save you from storing the same value twice.</p>
<p>Formulas aren't only for fields. Salesforce's reference on <a href={"https://developer.salesforce.com/docs/atlas.en-us.usefulFormulaFields.meta/usefulFormulaFields/customize_functions.htm"} target={"_blank"} rel={"nofollow noopener"}>formula operators and functions</a> says "all functions are available everywhere that you can include a formula, such as formula fields, validation rules, approval processes, and workflow rules, unless otherwise specified." Learn the syntax once and you can use it in all of those places, including the <a href={"https://www.saasverse.in/blogs/salesforce-validation-rules"}>Salesforce validation rules</a> that stop bad data at save.</p>
<p className="hsc-kicker"> Comparison </p>
<h2 id={"compare"}>Formula Field vs Roll-Up Summary vs Flow: Which Should You Use?</h2>
<p>Use a formula field when the value comes from the same record or a parent record. Use a roll-up summary when you need a count, total, minimum or maximum of child records. Use a flow when the value must be stored, changed later or sent somewhere.</p>
<p>Trailhead draws the line clearly: formula fields calculate "using fields within a single record," while roll-up summary fields "calculate values from a set of related records, such as those in a related list." The related records "must be directly related to the master through a master-detail relationship."</p>
<div className="hsc-tableWrap"><table><colgroup><col /><col /><col /><col /></colgroup><thead><tr className="header"><th></th><th>Formula field</th><th>Roll-up summary field</th><th>Record-triggered flow</th></tr></thead><tbody><tr className="odd"><td>Where the value comes from</td><td>Fields on the same record or a parent</td><td>Child records under a master-detail relationship</td><td>Any logic you build</td></tr><tr className="even"><td>Stored or calculated</td><td>Calculated when shown</td><td>Kept up to date by Salesforce</td><td>Written to a normal field</td></tr><tr className="odd"><td>Users can edit it</td><td>No</td><td>No</td><td>Yes, if field access allows</td></tr><tr className="even"><td>Typical use</td><td>Days to close, discount price, status labels</td><td>Number of open cases, total of line items</td><td>Copy a value at a point in time, update other records</td></tr><tr className="odd"><td>Needs</td><td>Customize Application permission</td><td>A master-detail relationship</td><td>Flow Builder and testing</td></tr></tbody></table></div>
<p>A common mistake is building a flow to fill in a value that a formula could calculate. The flow version can go stale when someone edits the source field and the flow doesn't fire. The opposite mistake also happens: using a formula for a value that must not change later, such as the price on the day a contract was signed. A formula will recalculate if the source changes, so that kind of value belongs in a normal field.</p>
<p>If the relationship between your objects is still being decided, our guide to <a href={"https://www.saasverse.in/blogs/salesforce-objects"}>Salesforce objects and relationships</a> explains when master-detail makes sense, which also decides whether a roll-up summary is possible.</p>
<p className="hsc-kicker"> Functions </p>
<h2 id={"functions"}>Which Salesforce Formula Functions Do You Use Most?</h2>
<p>Most business formulas use fewer than ten functions: IF, CASE, AND, OR, ISBLANK, BLANKVALUE, TODAY, NOW, TEXT and ISPICKVAL. Learn these and you can read most formulas in an org.</p>
<p>Here is how Salesforce's functions reference describes the main ones:</p>
<ul><li><strong>IF</strong> "Determines if expressions are true or false. Returns a given value if true and another value if false."</li><li><strong>CASE</strong> "Checks a given expression against a series of values," and returns an else result if none match.</li><li><strong>AND / OR</strong> check several conditions at once. AND needs all to be true, OR needs at least one.</li><li><strong>ISBLANK</strong> "Determines if an expression has a value, and returns TRUE if it doesn't."</li><li><strong>BLANKVALUE</strong> returns a substitute value when the first one is empty.</li><li><strong>TODAY</strong> "Returns the current date as a date data type," and <strong>NOW</strong> returns the current date and time.</li><li><strong>ADDMONTHS</strong> returns a date a set number of months before or after another date.</li></ul>
<p>One rule is worth remembering. The same reference says "you must use ISBLANK instead of ISNULL in new formulas," because ISBLANK "has the same functionality as ISNULL, but also supports text fields." Existing formulas with ISNULL keep working.</p>
<p>Picklist fields need special handling. You can't compare a picklist to text with a plain equals sign, so use ISPICKVAL, CASE, or TEXT to convert the value first.</p>
<div className="hsc-callout"><p><strong>Formulas, flows and validation rules piling up with nobody sure which does what?</strong> Our <a href={"https://www.saasverse.in/hire-salesforce-admin"}>Salesforce admin</a> team reviews the logic in your org, removes what's duplicated and documents what stays. We sign an NDA before we touch your org and reply within 24 hours. </p></div>
<p className="hsc-kicker"> Step by Step </p>
<h2 id={"create"}>How to Create a Formula Field in Salesforce</h2>
<p>Open Object Manager, pick the object, add a new field, choose Formula, select the return type, write the formula in the Advanced Formula tab, check the syntax, set field access, and save.</p>
<ol type={"1"}><li><strong>Write down what the field should show.</strong> "Number of days until the opportunity's close date" is clear. Agree it with the people who will use it.</li><li><strong>Open Object Manager.</strong> In Setup, open Object Manager and choose the object, such as Opportunity.</li><li><strong>Start a new field.</strong> Go to Fields and Relationships, click New and choose Formula as the field type.</li><li><strong>Name it and pick the return type.</strong> Enter a clear label and choose the type of data the formula returns, such as Number with 0 decimal places.</li><li><strong>Use the Advanced Formula tab.</strong> Trailhead says the editor "comes in two flavors: Simple and Advanced" and recommends the Advanced editor because it gives you the functions list.</li><li><strong>Insert fields and operators.</strong> Use Insert Field to pick fields, including parent fields for cross-object formulas, and Insert Operator for maths and logic.</li><li><strong>Check the syntax.</strong> Click Check Syntax to catch errors before you save. Add a short comment in the formula so the next admin knows why it exists.</li><li><strong>Decide how blanks are treated.</strong> For number, currency and percent fields, choose whether blank fields count as zero or stay blank.</li><li><strong>Set field-level security and page layouts.</strong> Show the field only to the profiles and permission sets that need it.</li><li><strong>Test with real records.</strong> Check a few records where you know the right answer, including ones with blank fields, then add the field to reports and list views.</li></ol>
<p>To create or change formula fields, a user needs the Customize Application permission, according to Salesforce's formula field reference. Build it in a sandbox first if other automation or integrations read the object.</p>
<p className="hsc-kicker"> Examples </p>
<h2 id={"examples"}>8 Salesforce Formula Field Examples</h2>
<p>These examples cover the requests admins get most often. Field names ending in __c are custom examples, so replace them with your own API names and test in a sandbox before you use them.</p>
<div className="hsc-tableWrap"><table><colgroup><col /><col /><col /><col /></colgroup><thead><tr className="header"><th>#</th><th>What it shows</th><th>Object, return type</th><th>Formula</th></tr></thead><tbody><tr className="odd"><td>1</td><td>Days left until close</td><td>Opportunity, Number</td><td><code>CloseDate - TODAY()</code></td></tr><tr className="even"><td>2</td><td>Amount after a 12% discount</td><td>Opportunity, Currency</td><td><code>ROUND( Amount - (Amount * 0.12), 2 )</code></td></tr><tr className="odd"><td>3</td><td>Parent account number on a contact</td><td>Contact, Text</td><td><code>Account.AccountNumber</code></td></tr><tr className="even"><td>4</td><td>Deal size label</td><td>Opportunity, Text</td><td><code>IF( Amount &gt;= 100000, "Large", IF( Amount &gt;= 25000, "Medium", "Small" ) )</code></td></tr><tr className="odd"><td>5</td><td>Priority as a number for sorting</td><td>Case, Number</td><td><code>CASE( Priority, "High", 1, "Medium", 2, 3 )</code></td></tr><tr className="even"><td>6</td><td>Flag contacts with no email</td><td>Contact, Checkbox</td><td><code>ISBLANK( Email )</code></td></tr><tr className="odd"><td>7</td><td>Best phone number to call</td><td>Contact, Text</td><td><code>BLANKVALUE( MobilePhone, Phone )</code></td></tr><tr className="even"><td>8</td><td>Renewal date 12 months after start</td><td>Custom object, Date</td><td><code>ADDMONTHS( Start_Date__c, 12 )</code></td></tr></tbody></table></div>
<p>Examples 1 to 3 come from Trailhead's formula fields unit. Example 4 nests one IF inside another; once you need more than three or four levels, CASE is usually easier to read. Example 6 is a simple way to build a data quality report: filter on the checkbox and you have a list of contacts to fix.</p>
<p>If you want to show these numbers to managers, add them to the right report type. Our guide to <a href={"https://www.saasverse.in/blogs/salesforce-reports-and-dashboards"}>Salesforce reports and dashboards</a> shows how to group and chart formula results.</p>
<p className="hsc-kicker"> Dates and Time Zones </p>
<h2 id={"dates"}>Why Are Salesforce Date Formulas Sometimes a Day Off?</h2>
<p>Salesforce stores Date and Date/Time values in GMT and converts them to each user's time zone only on screen. A formula that turns a Date/Time into text or a date works in GMT, so results can land on the wrong day.</p>
<p>Salesforce's guide to <a href={"https://developer.salesforce.com/docs/atlas.en-us.usefulFormulaFields.meta/usefulFormulaFields/formula_using_date_datetime.htm"} target={"_blank"} rel={"nofollow noopener"}>date and time values in formulas</a> says "Date and Date/Time values are stored in GMT" and "there's no way to determine a user's time zone in a formula." Its own example shows a user in San Francisco at 5:00 PM on 1 August getting a text result dated 2 August.</p>
<p>Three things from the same guide help in daily work:</p>
<ul><li>Subtracting two dates gives a number of days. Subtracting two Date/Time values gives a decimal, so 5.52 means five days, about 12 hours and 28 minutes.</li><li><code>TODAY() + 3</code> returns the date three days after today.</li><li><code>TEXT()</code> on a blank Date/Time returns "Z", so wrap it: <code>IF( ISBLANK( date/time ), "", TEXT( date/time ) )</code>.</li></ul>
<p>For anything that must convert between time zones, Salesforce recommends Apex rather than a formula. That is where our <a href={"https://www.saasverse.in/salesforce-custom-development-services"}>Salesforce custom development services</a> team usually comes in.</p>
<p className="hsc-kicker"> Checklist </p>
<h2 id={"checklist"}>Salesforce Formula Field Checklist</h2>
<p>Run through this before you save a new formula field, and once a year for the ones you already have.</p>
<ul className="hsc-checklist"><li> The field has a one-line purpose agreed with the people who use it </li><li> A formula is the right tool (not a roll-up summary, flow or stored value) </li><li> Return type and decimal places match how the number will be read </li><li> Blank fields are handled with ISBLANK or BLANKVALUE </li><li> Picklists use ISPICKVAL, CASE or TEXT, not a plain equals sign </li><li> Date/Time results checked for users in different time zones </li><li> A short comment in the formula explains why it exists </li><li> Field access set and tested with real records in a sandbox </li></ul>
<p className="hsc-kicker"> Why Saasverse </p>
<h2 id={"why-saasverse"}>Why Saasverse for Salesforce Admin and Development Work?</h2>
<ul><li>Salesforce Partner with Navigator Expert status</li><li>50+ certified people across admin, developer, consultant and architect roles</li><li>120+ projects for 41 clients in 19 countries</li><li>ISO 27001 and Cyber Essentials Plus certified</li><li>Offices in Jaipur and Boston, rated 5.0 on Clutch</li></ul>
<p>We start with the question your team is trying to answer, then pick the simplest tool that answers it: a formula, a roll-up summary, a flow or code. Every change is built and tested in a sandbox before it reaches production.</p>
<h2 id={"conclusion"}>Conclusion: Let Salesforce Do the Maths</h2>
<p>Salesforce formula fields turn repeated manual sums into values that are always up to date. Use them for anything calculated from the same record or a parent, roll-up summaries for totals of child records, and flows when a value must be stored. Keep a short list of functions handy, use ISBLANK for empty fields, watch time zones on Date/Time values, and test with real records before you share the field. If your org has formulas nobody can explain, <a href={"https://www.saasverse.in/contact-us"}>talk to Saasverse</a>. We reply within 24 hours.</p>
          
          <section className="py-12 md:py-16" id="author">
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
              <div className="text-center md:text-left">
                <span className="text-sm font-semibold uppercase tracking-wider text-blue-700">About the Author</span>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2 mb-3">Poorvi Tailang</h2>
                <p className="text-gray-600 text-base leading-7">Poorvi is a Salesforce Developer who builds CRM solutions, enterprise integrations and custom applications. She writes about Salesforce setup, data modeling, automation and development practice.</p>
              </div>
            </div>
          </section>
          
          <section id="faq">
            <h2>Frequently Asked Questions</h2>
            <div className="hsc-faq">
              {faqs.map(([question, answer]) => <details key={question}><summary><h3>{question}</h3></summary><p>{answer}</p></details>)}
            </div>
          </section>
          
        </article>
      </div>
      <BlogSlider />
      <CTASection />
    </div>
  );
}
