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
const URL_PATH = "https://www.saasverse.in/blogs/salesforce-validation-rules";
const TITLE = "Salesforce Validation Rules: Examples and Best Practices";
const DESCRIPTION = "Salesforce validation rules explained: how they work, when they run, how to create one, 8 example formulas, and how to avoid blocking imports and users.";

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
      url: "/images/blogs/salesforce-validation-rules.webp",
      width: 1200,
      height: 630,
      alt: TITLE,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/blogs/salesforce-validation-rules.webp"],
  },
};

const toc = [
  { id: "what-is", label: "What are validation rules in Salesforce?" },
  { id: "how-it-works", label: "How do validation rules work when a record is saved?" },
  { id: "create", label: "How do you create a validation rule in Salesforce?" },
  { id: "examples", label: "8 Salesforce validation rule examples you can adapt" },
  { id: "compare", label: "Validation rules vs required fields, flows and duplicate rules" },
  { id: "best-practices", label: "Validation rule best practices" },
  { id: "why-saasverse", label: "Why Saasverse?" },
  { id: "conclusion", label: "Conclusion" },
  { id: "faq", label: "Frequently asked questions" },
];

const faqs: [string, string][] = [
  ["What is a validation rule in Salesforce?", "A validation rule is a formula on an object that checks a record's data when it is saved. If the formula returns TRUE, Salesforce blocks the save and shows your error message at the top of the page or next to a field. Admins create rules in Object Manager without code, using the same functions as formula fields."],
  ["When do validation rules run in Salesforce?", "Validation rules run every time a record is created or edited. In the save order, they run after before-save record-triggered flows and before triggers, and before duplicate rules and after triggers. If a workflow field update changes the record later in the save, custom validation rules aren't run again, according to the Apex Developer Guide."],
  ["Do validation rules apply to Data Loader and API updates?", "Yes. Validation rules check records saved through integrations, imports and Data Loader, not only records saved on a page. That is why a new rule can make a nightly sync or bulk load fail. Test files in a sandbox first and give approved integration users a custom permission that the rule checks before blocking."],
  ["How do I bypass a validation rule for an integration user?", "Create a custom permission, for example Bypass_Validation, and assign it to the integration user through a permission set. Then add NOT($Permission.Bypass_Validation) inside the rule's AND() condition. Only users with that permission skip the rule, and you can remove it at any time without editing the formula."],
  ["What is the difference between a validation rule and a required field?", "A required field must always have a value on every record. A validation rule can require or limit a value only under conditions, for example an Amount only once the stage reaches Proposal. Use required fields for values that are always needed and validation rules for values that depend on other fields."],
  ["Can a validation rule check a field on a related record?", "Yes. Validation rule formulas can reference fields on parent records through relationships, for example Account.Type on an opportunity or contact. This lets you block a save based on the parent's data. Keep these rules simple and test them, because a change on the parent can make child records fail their next save."],
  ["Why is my validation rule not firing?", "Check that the rule is active and that the formula returns TRUE for the bad data, since TRUE means \"show the error\". Rules using ISCHANGED or PRIORVALUE don't fire on new records unless you add ISNEW. Values set later by a workflow field update aren't checked again, so test the full save in a sandbox."],
  ["Where should a validation rule error message appear?", "Show the message next to the field the user needs to fix whenever you can, and use Top of Page when the rule involves several fields. Write it as an instruction, such as \"Enter an Amount before moving to Proposal\". Salesforce Help notes that case milestone and Ideas rules can only show errors at the top of the page."],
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
      headline: "Salesforce Validation Rules: What They Are, How to Write Them and 8 Examples You Can Use",
      description: DESCRIPTION,
      mainEntityOfPage: { "@type": "WebPage", "@id": URL_PATH },
      image: ["https://www.saasverse.in/images/blogs/salesforce-validation-rules.webp"],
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
      datePublished: "2026-12-07",
      dateModified: "2026-12-07",
      inLanguage: "en-US",
      keywords: "salesforce validation rules, validation rules in salesforce, salesforce validation rule examples",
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
        { "@type": "ListItem", position: 3, name: "Salesforce Validation Rules", item: URL_PATH },
      ],
    },
  ];

  return (
    <div className={`hsc-page ${display.variable} ${text.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBanner
        image="/images/banner/banner002.webp"
        title="Salesforce Validation Rules: Examples and Best Practices"
        description="Learn how Salesforce validation rules work, how to create them, and 8 example formulas you can adapt without blocking imports or users."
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
            Salesforce validation rules check the data on a record before it is saved. Each rule has a formula and an error message. If the formula returns TRUE, Salesforce blocks the save and shows the message, so the user fixes the data first. Rules work on standard and custom objects and use the same formula language as formula fields.
          </p>
          <p>
            Most bad data in Salesforce isn&apos;t entered on purpose. A rep is in a hurry and skips the amount. Someone types a phone number into the postal code field. An opportunity is marked Closed Lost with no reason, and the quarterly review has nothing to learn from. Salesforce validation rules stop these problems at the point of entry. This guide covers how they work, where they sit in the save order, how to create one, 8 example formulas, and the habits that keep rules from blocking imports and annoying your users.
          </p>

          <div className="hsc-takeaways">
            <h2>Key Takeaways</h2>
            <p className="text-sm text-gray-500">Checked 7 December 2026</p>
            <ul>
              <li>Trailhead: if the error condition formula results in TRUE, the record is blocked from being saved and an error message is displayed to the user.</li>
              <li>Salesforce Help: every rule has a Rule Name (up to 40 characters, no spaces), an Active checkbox, a Description (up to 255 characters), an Error Condition Formula, an Error Message and an Error Location.</li>
              <li>Apex Developer Guide (Winter &apos;27): custom validation rules run after before-save record-triggered flows and before triggers, and before duplicate rules and after triggers.</li>
              <li>Apex Developer Guide: when a workflow field update changes a record, custom validation rules aren&apos;t run again.</li>
            </ul>
          </div>

          <ul className="hsc-stats">
            <li><strong>TRUE = blocked</strong><span>a TRUE formula result stops the save (Trailhead)</span></li>
            <li><strong>40 characters</strong><span>maximum length of a rule name (Salesforce Help)</span></li>
            <li><strong>Step 5</strong><span>where custom validation rules run in the save order (Apex Developer Guide)</span></li>
          </ul>

          <section id="what-is">
            <span className="hsc-kicker">The Basics</span>
            <h2>What Are Validation Rules in Salesforce?</h2>
            <p>A validation rule is a formula that describes bad data. When a user saves a record and the formula returns TRUE, Salesforce refuses the save and shows your error message, either at the top of the page or next to a field.</p>
            <p>The logic catches people out at first, because you write the condition for the error, not for the good value. &quot;Amount is blank and Stage is Proposal&quot; is the rule. If that is true, the record is wrong.</p>
            <p>Trailhead&apos;s module on <a href="https://trailhead.salesforce.com/content/learn/modules/validation-rules/get-started-with-validation-rules" target="_blank" rel="nofollow noopener">getting started with validation rules</a> uses a simple example: an account number must be exactly eight characters if it&apos;s filled in. The formula is <code>AND(NOT(ISBLANK(AccountNumber)), LEN(AccountNumber) != 8)</code>. A blank account number passes. An eight character number passes. Anything else is blocked.</p>
            <p>Validation rules are available on standard objects such as accounts, contacts, leads, opportunities and cases, and on custom objects. You build them in Setup with point and click tools and a formula editor, so an admin can own them without writing code.</p>
          </section>

          <section id="how-it-works">
            <span className="hsc-kicker">How It Works</span>
            <h2>How Do Validation Rules Work When a Record Is Saved?</h2>
            <p>Validation rules run every time a record is created or edited, after before-save flows and before triggers have changed the record, and before duplicate rules and after triggers run. If any active rule returns TRUE, the whole save stops.</p>
            <p>The Apex Developer Guide page on the <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_order_of_execution.htm" target="_blank" rel="nofollow noopener">Salesforce order of execution</a> lists the steps. In short:</p>
            <ol className="hsc-plainList">
              <li>Salesforce loads the record and runs system validation, such as required layout fields and field formats.</li>
              <li>Record-triggered flows set to run before save make their changes.</li>
              <li>Before triggers run.</li>
              <li>System validation runs again, along with your custom validation rules.</li>
              <li>Duplicate rules run.</li>
              <li>The record is saved (not yet committed), after triggers run, and later after-save flows run.</li>
            </ol>
            <p>This order matters in two ways. First, a before-save flow can fill in a field so that your rule passes, which is useful. Second, the guide says that when a workflow field update changes the record later in the save, custom validation rules aren&apos;t run again. Don&apos;t rely on a validation rule to police values that automation sets after the fact.</p>
            <p>Validation rules also apply to records that don&apos;t come from the page layout, such as integrations and bulk loads. That is the most common surprise. A rule added on Monday can make a nightly sync or a large import fail on Tuesday. Before any bulk update, read our guide to <Link href="/blogs/salesforce-data-loader">using Salesforce Data Loader safely</Link> and test the file against your active rules in a sandbox.</p>
          </section>

          <section id="create">
            <span className="hsc-kicker">How To</span>
            <h2>How Do You Create a Validation Rule in Salesforce?</h2>
            <p>Go to Setup, open Object Manager, pick the object, click Validation Rules and then New. Name the rule, write the error condition formula, add a clear error message, choose where it shows, and save it as active.</p>
            <ol className="hsc-plainList">
              <li><strong>Open Setup &gt; Object Manager</strong> and select the object, for example Opportunity.</li>
              <li><strong>Click Validation Rules, then New.</strong></li>
              <li><strong>Enter a Rule Name</strong> of up to 40 characters with no spaces, for example OPP_Amount_Required_At_Proposal. Leave <strong>Active</strong> ticked only when you are ready.</li>
              <li><strong>Write a Description</strong> (up to 255 characters) that says what the rule blocks and who asked for it.</li>
              <li><strong>Write the Error Condition Formula.</strong> Use Insert Field and Check Syntax, and remember that TRUE means &quot;show the error&quot;.</li>
              <li><strong>Write the Error Message</strong> in plain words: what is wrong and what to do. &quot;Enter an Amount before moving to Proposal&quot; beats &quot;Invalid data&quot;.</li>
              <li><strong>Pick the Error Location:</strong> Top of Page or a specific field. Showing the message on the field saves users from hunting for it.</li>
              <li><strong>Save, then test in a sandbox</strong> with one record that should fail and one that should pass.</li>
            </ol>
            <p>Salesforce Help on <a href="https://help.salesforce.com/s/articleView?language=en_US&amp;id=platform.fields_validation_rules_fields.htm&amp;type=5" target="_blank" rel="nofollow noopener">validation rules fields</a> also notes that error messages can only be shown at the top of the page for case milestones and Ideas.</p>
          </section>

          <section id="examples">
            <span className="hsc-kicker">Examples</span>
            <h2>8 Salesforce Validation Rule Examples You Can Adapt</h2>
            <p>The examples below cover the rules most orgs need first: required values at a stage, date checks, format checks, protected stages and a bypass for integrations. Change the field API names and picklist values to match your org, and test each one in a sandbox.</p>
            <DataTable
              caption="8 Salesforce validation rule examples with formulas and error messages"
              head={["#", "What it blocks", "Error condition formula", "Example error message"]}
              codeCols={[2]}
              rows={[
                ["1", "Account number that isn't 8 characters", "AND(NOT(ISBLANK(AccountNumber)), LEN(AccountNumber) != 8)", "Account Number must be 8 characters."],
                ["2", "Close date in the past on new or edited opportunities", "AND(OR(ISNEW(), ISCHANGED(CloseDate)), CloseDate < TODAY())", "Close Date can't be in the past."],
                ["3", "No amount once the deal reaches Proposal", "AND(ISPICKVAL(StageName, \"Proposal/Price Quote\"), ISBLANK(Amount))", "Enter an Amount before moving to Proposal."],
                ["4", "Closed Lost with no loss reason", "AND(ISPICKVAL(StageName, \"Closed Lost\"), ISBLANK(TEXT(Loss_Reason__c)))", "Choose a Loss Reason for lost deals."],
                ["5", "Reopening a Closed Won deal", "AND(ISCHANGED(StageName), ISPICKVAL(PRIORVALUE(StageName), \"Closed Won\"))", "Closed Won deals can't be reopened. Ask your admin."],
                ["6", "Phone with letters or odd characters", "AND(NOT(ISBLANK(Phone)), NOT(REGEX(Phone, \"[0-9()+ -]{7,20}\")))", "Use digits, spaces, +, ( ) or - in Phone."],
                ["7", "US billing address with no postal code", "AND(BillingCountry = \"United States\", ISBLANK(BillingPostalCode))", "Enter a postal code for US addresses."],
                ["8", "Large discount without manager sign-off", "AND(Discount__c > 0.2, NOT(Manager_Approved__c))", "Discounts over 20% need manager approval."],
              ]}
            />
            <p>A few notes on these. Picklists need <code>ISPICKVAL()</code> or <code>TEXT()</code>, not a plain equals sign. <code>ISCHANGED()</code> and <code>PRIORVALUE()</code> only make sense on edits, which is why example 2 adds <code>ISNEW()</code> for new records. Examples 4 and 8 use custom fields, so your API names will differ.</p>
            <p>To let an integration user or a one-off data load skip a rule, create a custom permission such as Bypass_Validation, assign it through a permission set, and wrap the rule: <code>AND(NOT($Permission.Bypass_Validation), &lt;your condition&gt;)</code>. This is cleaner than checking profile names inside every formula.</p>
            <aside className="hsc-callout">
              <p><strong>Too many rules, or not enough?</strong> Our <Link href="/hire-salesforce-admin">Salesforce admin</Link> team can review the validation rules on your key objects, remove the ones nobody understands, and add the few that protect your reports. We sign an NDA before we look at your org.</p>
            </aside>
          </section>

          <section id="compare">
            <span className="hsc-kicker">Comparison</span>
            <h2>Validation Rules vs Required Fields, Flows and Duplicate Rules</h2>
            <p>Use a required field when a value is always needed, a validation rule when it depends on conditions, a before-save flow when Salesforce can fill in the value itself, and a duplicate rule when the problem is a second copy of the same record.</p>
            <DataTable
              caption="Comparison of required fields, validation rules, before-save flows and duplicate rules"
              head={["Tool", "Best for", "Runs on", "Example"]}
              rows={[
                ["Required field (field level)", "A value that is always needed on every record", "Every save, any source", "Last Name on contacts"],
                ["Required on page layout", "A value needed when users edit in that layout", "Saves from that page layout only", "Phone on a sales layout"],
                ["Validation rule", "A value needed or limited under conditions", "Every save, after before-save flows and 'before' triggers, but before duplicate rules and 'after' triggers.", "Amount required at Proposal"],
                ["Before-save flow", "Setting or fixing a value automatically", "Every save, before validation rules", "Copy Billing Country to a region field"],
                ["Duplicate rule", "Stopping or warning on a second copy of a record", "Every save, after validation rules", "Same email on two contacts"],
              ]}
            />
            <p>A good habit: if a rule exists only because people forget to fill in something Salesforce could work out, replace the rule with a before-save flow. Users get fewer error messages and the data is still right. For the duplicate side of data quality, see our guide to <Link href="/blogs/salesforce-duplicate-management">Salesforce duplicate management</Link>.</p>
          </section>

          <section id="best-practices">
            <span className="hsc-kicker">Best Practices</span>
            <h2>Validation Rule Best Practices</h2>
            <p>Good validation rules are few, clearly named, tested against real data and easy to switch off for approved integrations. Check each rule against this list before you activate it.</p>
            <ol className="hsc-checklist">
              <li>The rule protects something people report on or act on, such as amount, stage, owner or close date</li>
              <li>The name follows one pattern, such as OBJECT_What_It_Checks, and the description says who asked for it</li>
              <li>The error message tells the user what to do, and sits on the field where possible</li>
              <li>The formula was tested in a sandbox with records that should pass and records that should fail</li>
              <li>Integration users and bulk loads were checked, with a custom permission bypass where it is approved</li>
              <li>Existing records were reviewed, because old records that break the rule will fail on their next edit</li>
              <li>Automation that sets the same field was checked, so a flow and a rule don&apos;t fight each other</li>
              <li>The rule is listed in your release notes and reviewed once a quarter</li>
            </ol>
            <p>The point about existing records catches many teams. A new rule doesn&apos;t change old data, but the next time someone edits an old record for any reason, the rule fires. Run a report on records that would fail before you switch the rule on, and clean them up first or limit the rule with <code>ISNEW()</code> or <code>ISCHANGED()</code>.</p>
            <p>If your team doesn&apos;t have time to look after rules, flows and data checks every month, our <Link href="/salesforce-support-and-maintenance-services">Salesforce support and maintenance services</Link> cover this kind of upkeep alongside user requests and release testing.</p>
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
            <h2>Conclusion: Write Fewer Rules, and Write Them Well</h2>
            <p>Salesforce validation rules are the simplest way to stop bad data at the point of entry. Write the formula for the error condition, give the user a clear message on the right field, and test against real records and integrations before you activate. Remember where rules sit in the save order: after before-save flows and before triggers, before duplicate rules. Start with the fields your reports depend on, use a custom permission for approved bypasses, and review your rules every quarter. If you&apos;d like help cleaning up the rules you have or adding the right ones, <Link href="/contact-us">talk to Saasverse about your Salesforce data quality</Link>. We reply within 24 hours.</p>
            <div className="hsc-cta">
              <h3 className="text-xl md:text-2xl font-bold mb-3">Need Help With Salesforce Validation Rules?</h3>
              <p className="text-gray-200">Talk to our Salesforce team about validation rules, data quality and clean imports.</p>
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