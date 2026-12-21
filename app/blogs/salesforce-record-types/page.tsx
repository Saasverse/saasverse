import type { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import PageBanner from "@/app/components/PageBanner";
import CTASection from "@/app/components/Home/CTASection";
import BlogSlider from "@/app/components/BlogSlider";

const display = Bricolage_Grotesque({ variable: "--font-display", display: "swap", subsets: ["latin"] });
const text = Newsreader({ variable: "--font-text", display: "swap", subsets: ["latin"] });

const URL_PATH = "https://www.saasverse.in/blogs/salesforce-record-types";
const TITLE = "Salesforce Record Types: What They Are, When to Use Them and How to Set Them Up";
const DESCRIPTION = "Learn what Salesforce record types are, how they control page layouts, picklists and business processes, when to use them, and how to set one up well.";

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
.hsc-article h1{font-size:clamp(2rem,4vw,3.35rem);line-height:1.12;letter-spacing:-.035em;color:var(--brand-deep);font-weight:800;margin:0 0 1.25rem;text-wrap:balance}
.hsc-article .hsc-authorLabel{font-size:.8rem;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin:0 0 .35rem}
.hsc-article .hsc-authorName{font-size:1.15rem;margin:0 0 .2rem}
.hsc-article .hsc-authorRole{color:var(--muted);margin:0 0 .75rem}
.hsc-article .hsc-stats{list-style:none}
.hsc-article .hsc-callout a{font-weight:700}
`

export const metadata: Metadata = {
  title: "Salesforce Record Types: What They Are, When to Use Them and How to Set Them Up",
  description: "Learn what Salesforce record types are, how they control page layouts, picklists and business processes, when to use them, and how to set one up well.",
  alternates: { canonical: "https://www.saasverse.in/blogs/salesforce-record-types" },
  openGraph: { title: "Salesforce Record Types: What They Are, When to Use Them and How to Set Them Up", description: "Learn what Salesforce record types are, how they control page layouts, picklists and business processes, when to use them, and how to set one up well.", url: "https://www.saasverse.in/blogs/salesforce-record-types", type: "article", siteName: "Saasverse", images: [{ url: "/images/blogs/salesforce-record-types.webp", width: 1200, height: 630, alt: "Salesforce Record Types: What They Are, When to Use Them and How to Set Them Up" }] },
  twitter: { card: "summary_large_image", title: "Salesforce Record Types: What They Are, When to Use Them and How to Set Them Up", description: "Learn what Salesforce record types are, how they control page layouts, picklists and business processes, when to use them, and how to set one up well.", images: ["/images/blogs/salesforce-record-types.webp"] },
};

const toc = [
  { id: "what-are-record-types", label: "What are Salesforce record types?" },
  { id: "how-they-work", label: "How do record types work?" },
  { id: "comparison", label: "Record types vs page layouts vs permission\nsets" },
  { id: "when-to-use", label: "When should you use record types?" },
  { id: "create", label: "How to create a record type" },
  { id: "automation", label: "Record types in Flow, Apex and reports" },
  { id: "checklist", label: "Record type checklist" },
  { id: "conclusion", label: "Conclusion" },
  { id: "faq", label: "FAQ" }
];

const faqs = [
  ["What is a record type in\nSalesforce?", "A record type is a version of a Salesforce object for one kind of\nrecord. It decides which page layout users see, which picklist values\nthey can choose and, for leads, opportunities, cases and solutions,\nwhich business process the record follows. All record types of an object\nshare the same fields and data."],
  ["What\nis the difference between a record type and a page layout?", "A page layout controls how a record looks: fields, sections, buttons\nand related lists. A record type controls which kind of record it is,\nwhich picklist values and business process apply, and which layout each\nprofile sees. You can have several layouts without record types, but\nevery record type needs a layout."],
  ["What is the Master record\ntype?", "Every object has a Master record type. Salesforce describes it as the\ndefault record type used when a record has no custom record type\nassociated with it. It can use all values in the master picklist. Don't\nname a custom record type \"Master\", because that name is reserved."],
  ["Can record types\nrestrict who sees records?", "No. Salesforce says not to use record types as an access control\nmechanism. Profile assignment decides who can create and edit records of\na record type, but not who can read them. To hide records, use the\norganization-wide defaults, role hierarchy and sharing rules."],
  ["Why don't users see\nthe record type picker?", "If a user has only one record type available for an object,\nSalesforce skips the picker and uses that record type. If a user should\nchoose but doesn't see the picker, check which record types their\nprofile and permission sets make available, and which one is set as\ntheir default."],
  ["What happens\nwhen you deactivate a record type?", "Deactivating a record type means no new records can be created with\nit. Existing records keep the record type and their page layout.\nDeactivation doesn't remove the record type from profiles or permission\nsets, so clean those up and review old records before you delete it."],
  ["Should\nI use the record type ID or name in Flow and Apex?", "Use the developer name. Record type IDs can differ between sandboxes\nand production, and labels change when someone renames them. Look up the\nID at run time by querying the RecordType object or using the\nRecordTypeInfo class, then use that ID in your logic."],
  ["How many record\ntypes should an object have?", "There is no ideal number. Add a record type only when a group of\nrecords follows a different process or needs different picklist values.\nEach extra record type adds layouts, picklist settings and automation\nbranches to maintain, so most orgs are easier to run with fewer,\nwell-named record types."]
];

export default function Page() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${URL_PATH}#article`, headline: "Salesforce\nRecord Types: What They Are, When to Use Them and How to Set Them\nUp", description: DESCRIPTION, image: ["https://www.saasverse.in/images/blogs/salesforce-record-types.webp"], author: { "@type": "Person", name: "Poorvi Tailang", jobTitle: "Salesforce Developer", worksFor: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" } }, publisher: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" }, datePublished: "2026-12-21", dateModified: "2026-12-21", mainEntityOfPage: URL_PATH, keywords: "Salesforce record types, record type vs page layout, Salesforce business process" },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.saasverse.in/" }, { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.saasverse.in/blogs" }, { "@type": "ListItem", position: 3, name: "Salesforce\nRecord Types: What They Are, When to Use Them and How to Set Them\nUp", item: URL_PATH }] },
  ];
  return <div className={`hsc-page ${display.variable} ${text.variable}`}>
    <style dangerouslySetInnerHTML={{ __html: CSS }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <PageBanner image="/images/banner/banner002.webp" title={TITLE} description={DESCRIPTION} />
    <div className="hsc-layout">
      <aside className="hsc-toc" aria-label="In this guide"><p className="hsc-tocTitle">In this guide</p><ol>{toc.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ol></aside>
      <article className="hsc-article">

<p className="hsc-kicker">
Salesforce Admin
</p>

<h2 id="salesforce-record-types-what-they-are-when-to-use-them-and-how-to-set-them-up">Salesforce Record Types: What They Are, When to Use Them and How to Set Them Up</h2>

<p className="hsc-byline">
By <a href="#author">Poorvi Tailang</a>, Salesforce Developer ·
Published 21 Dec 2026 · Updated 21 Dec 2026 · 8 min read
</p>

<p>Salesforce record types let one object work in different ways for
different kinds of records. Each record type can have its own page
layout, its own picklist values and, for leads, opportunities, cases and
solutions, its own business process. Your new business deals and your
renewals can live on the Opportunity object but follow different
stages.</p>

<p>Most orgs meet record types when one object starts doing two jobs.
Sales wants new deals and renewals tracked differently. Support handles
complaints and warranty claims in the same Case object. Without record
types, everyone sees every field and every picklist value, and the data
gets messy fast. This guide explains what Salesforce record types are,
how they differ from page layouts and permission sets, when you should
and shouldn't add one, how to create one, and how to use them safely in
automation and code.</p>


<div className="hsc-takeaways"><p><strong>Key takeaways (checked 21 Dec 2026):</strong></p><ul><li>
Salesforce Help: "Record types let you offer different business
processes, picklist values, and page layouts to different users."
</li><li>
Salesforce Metadata API guide: "Don't use record types as an access
control mechanism."
</li><li>
Lead, opportunity, solution and case record types need a business
process, such as a sales process or support process.
</li><li>
Deactivating a record type stops new records from using it. Existing
records keep it.
</li></ul></div>

<div className="hsc-stats"><div className="hsc-stat"><strong>3</strong><span>things a record type controls: business process,
picklist values, page layout (Salesforce Help)</span></div><div className="hsc-stat"><strong>4</strong><span>objects whose record types need a business
process: lead, opportunity, solution, case (Metadata API guide)</span></div><div className="hsc-stat"><strong>80</strong><span>characters maximum for a record type label
(Salesforce object reference)</span></div></div>

<p className="hsc-kicker">
The Basics
</p>

<h2 id="what-are-record-types">What Are Salesforce Record Types?</h2>

<p>A record type is a version of an object for one kind of record. It
decides which page layout people see, which picklist values they can
choose, and which stages or statuses the record moves through. The
object, its fields and its data stay the same.</p>

<p>The
<a href="https://help.salesforce.com/s/articleView?id=platform.customize_recordtype.htm&type=5" target="_blank" rel="nofollow noopener">Salesforce
Help guide to record types</a> puts it in one line: "Record types let
you offer different business processes, picklist values, and page
layouts to different users." Salesforce's own example is a company where
only the consulting division receives leads through seminars, so only
that team should see "Seminar" as a lead source.</p>

<p>Three ideas sit underneath every record type:</p>

<ul><li><strong>The master picklist.</strong> Each picklist field has one
full list of values. A record type shows a subset of it.</li><li><strong>Business processes.</strong> Sales processes, support
processes, lead processes and solution processes decide which Stage or
Status values a record can move through.</li><li><strong>The Master record type.</strong> Every object has one.
Salesforce describes it as "the default record type that's used when a
record has no custom record type associated with it."</li></ul>

<p className="hsc-kicker">
How It Works
</p>

<h2 id="how-they-work">How Do Record Types Work?</h2>

<p>Record types work through three settings: which profiles can use each
record type, which one is the default for each profile, and which page
layout each profile sees for each record type. When a user creates a
record, Salesforce applies the record type's picklist values and the
layout set for that user's profile.</p>

<p>Here is what happens when a sales rep clicks New on Opportunity in an
org with two record types, "New Business" and "Renewal":</p>

<ol type="1"><li>Salesforce checks which record types are available to the rep's
profile or permission sets.</li><li>If more than one is available, the rep picks one. If only one is
available, there is no picker and that record type is used.</li><li>The record type's business process sets the Stage values, so a
renewal might skip "Prospecting".</li><li>Other picklists show only the values chosen for that record
type.</li><li>The page layout assigned to the rep's profile for that record type
controls the fields, sections and related lists on the page.</li></ol>

<p>One rule surprises many admins. Record types shape what people see
when they create and edit records, but they do not hide data. The
<a href="https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_recordtype.htm" target="_blank" rel="nofollow noopener">Metadata
API reference for RecordType</a> says profile assignment "governs create
and edit access for an object but doesn't govern read access." If people
must not see certain records, use sharing settings, not record
types.</p>

<p className="hsc-kicker">
Comparison
</p>

<h2 id="comparison">Record Types vs Page Layouts vs Permission Sets:
What Is the Difference?</h2>

<p>Page layouts control how a record looks. Record types control which
kind of record it is and which values and process it follows. Permission
sets and profiles control who can do what. Most orgs use all three
together.</p>

<div className="hsc-tableWrap"><table><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr className="header"><th>Question</th><th>Record type</th><th>Page layout</th><th>Permission set or profile</th></tr></thead><tbody><tr className="odd"><td>What does it control?</td><td>Business process, picklist values, which layout applies</td><td>Fields, sections, buttons, related lists on the page</td><td>Object, field and feature permissions</td></tr><tr className="even"><td>Is it stored on the record?</td><td>Yes, as RecordTypeId</td><td>No</td><td>No, it belongs to the user</td></tr><tr className="odd"><td>Can it limit picklist values?</td><td>Yes</td><td>No</td><td>No</td></tr><tr className="even"><td>Can it hide records from users?</td><td>No</td><td>No</td><td>No (sharing settings do that)</td></tr><tr className="odd"><td>Can it hide a field's data?</td><td>No</td><td>Removes the field from the page only</td><td>Yes, through field-level security</td></tr><tr className="even"><td>Typical example</td><td>"Renewal" opportunities with their own stages</td><td>A shorter layout for support agents</td><td>Edit access to Contracts for the finance team</td></tr></tbody></table></div>

<p>A quick way to decide: if two groups need different fields on screen
but the same process, a second page layout is enough. If the process or
the allowed values differ, you need a record type. If people must not
see or edit something, fix access with <a href="https://www.saasverse.in/blogs/salesforce-permission-sets">Salesforce
permission sets</a> and sharing.</p>

<p className="hsc-kicker">
When to Use Them
</p>

<h2 id="when-to-use">When Should You Use Record Types (and When
Not)?</h2>

<p>Use a record type when records of the same object follow a different
process or need different picklist values. Don't add one just to move a
few fields around, because every extra record type adds layouts,
picklists and automation paths to look after.</p>

<p>Good reasons to add a record type:</p>

<ul><li><strong>Different processes.</strong> New business and renewals, or
B2B and B2C deals, move through different stages.</li><li><strong>Different values.</strong> Warranty cases and billing cases
need different Case Reason values.</li><li><strong>Different teams on one object.</strong> Two divisions share
Leads but qualify them differently.</li><li><strong>Reporting by kind of record.</strong> You want to filter
reports by "Partner Account" vs "Customer Account" without relying on a
free-text field.</li></ul>

<p>Weak reasons, where something simpler works:</p>

<ul><li>Showing or hiding a few fields: use a page layout or Dynamic Forms
on the Lightning record page.</li><li>Hiding records from a team: use sharing settings.</li><li>A category that never changes the process: a picklist field may be
enough.</li></ul>

<p>A common sign of trouble is an object with eight or nine record types
that nobody can explain. Each one has its own picklist settings and
often its own branch in every flow, so a simple new value turns into an
afternoon of edits. If that sounds like your org, a review from an
experienced <a href="https://www.saasverse.in/hire-salesforce-admin">Salesforce
admin</a> usually finds record types that can be merged or retired.</p>

<div className="hsc-callout"><p><strong>Too many record types, or not sure you need one?</strong>
Saasverse reviews your objects, layouts and automation and tells you
what to keep, merge or retire. See our
<a href="https://www.saasverse.in/salesforce-consulting-company">Salesforce
consulting services</a>. We sign an NDA before we access your org and
reply within 24 hours.
</p></div>

<p className="hsc-kicker">
Step by Step
</p>

<h2 id="create">How to Create a Record Type in Salesforce</h2>

<p>To create a record type, add all values to the master picklist first,
create the business process if the object needs one, then create the
record type in Object Manager and assign it to profiles and page
layouts. Test it with a user from each profile before you tell the
team.</p>

<ol type="1"><li><strong>Plan on paper.</strong> Write down the record type name, who
uses it, its picklist values, its stages or statuses, and its page
layout.</li><li><strong>Add picklist values to the master picklist.</strong> A
record type can only offer values that exist in the field's full
list.</li><li><strong>Create the business process</strong> (lead, opportunity,
case and solution only), for example a "Renewal Sales Process" with its
own Stage values.</li><li><strong>Open Object Manager</strong>, choose the object, go to
Record Types and click New.</li><li><strong>Choose an existing record type to copy from</strong> (or
Master), then enter a clear label, a name and a description. Don't call
it "Master", which is reserved.</li><li><strong>Select the business process</strong> if the object asks for
one, and tick Active.</li><li><strong>Make it available to profiles</strong> and choose which
profiles get it as their default.</li><li><strong>Assign page layouts</strong> for each profile, or one layout
for everyone.</li><li><strong>Edit picklist values for the record type</strong> so each
picklist shows only the right subset.</li><li><strong>Test in a sandbox</strong> with one user per profile, then
deploy and update any flows, reports and list views that need it.</li></ol>

<p>Changing record types needs the Customize Application permission.
Build and test in a sandbox first, because record types touch layouts,
picklists and automation at the same time.</p>

<p className="hsc-kicker">
Automation
</p>

<h2 id="automation">How Do Record Types Work in Flow, Apex and
Reports?</h2>

<p>In automation, record types are stored as a RecordTypeId on each
record. Flows, validation rules and Apex should check the record type's
developer name, not a hard-coded ID or its label, because IDs differ
between sandboxes and production and labels get renamed.</p>

<ul><li><strong>Validation rules and formulas</strong> can check
<code>RecordType.DeveloperName</code>, so a rule applies only to
renewals. Our guide to <a href="https://www.saasverse.in/blogs/salesforce-validation-rules">Salesforce
validation rules</a> shows how to scope rules this way.</li><li><strong>Flows</strong> can use entry conditions on the record type,
or get the record type by developer name before creating a record.</li><li><strong>Apex</strong> can describe record types with the
RecordTypeInfo class or query the RecordType object.</li><li><strong>Reports</strong> can group or filter by Record Type, which
is often the cleanest way to split pipeline or case volume.</li></ul>

<p>In Apex, the
<a href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_RecordTypeInfo.htm" target="_blank" rel="nofollow noopener">RecordTypeInfo
Apex reference</a> lists methods such as <code>getRecordTypeId()</code>,
<code>getDeveloperName()</code>, <code>isAvailable()</code> and
<code>isDefaultRecordTypeMapping()</code>. A simple, safe pattern is to
query by developer name:</p>

<pre><code>{`Id renewalTypeId = [
    SELECT Id FROM RecordType
    WHERE SobjectType = 'Opportunity'
    AND DeveloperName = 'Renewal'
    AND IsActive = true
    LIMIT 1
].Id;`}</code></pre>

<p>The same query works in any org, because developer names move with
your deployments and IDs don't.</p>

<p className="hsc-kicker">
Checklist
</p>

<h2 id="checklist">Salesforce Record Type Checklist</h2>

<p>Use this before you add a new record type and when you review old
ones.</p>

<ul className="hsc-checklist"><li>
The record type changes the process or the picklist values, not just a
few fields
</li><li>
Its label, name and description say clearly what it is for
</li><li>
Every new picklist value exists in the master picklist first
</li><li>
Each profile has the right default record type
</li><li>
Page layouts are assigned for every profile that uses it
</li><li>
Flows, validation rules and Apex use the developer name, not a
hard-coded ID
</li><li>
Access is controlled by sharing and permissions, not by the record type
</li><li>
Old record types are deactivated and their records reviewed before
deletion
</li></ul>

<p className="hsc-kicker">
Why Saasverse
</p>

<h2 id="why-saasverse">Why Saasverse for Salesforce Admin and Setup
Work?</h2>

<ul><li>Salesforce Partner with Navigator Expert status</li><li>50+ certified people across admin, developer, consultant and
architect roles</li><li>120+ projects for 41 clients in 19 countries</li><li>ISO 27001 and Cyber Essentials Plus certified</li><li>Offices in Jaipur and Boston, rated 5.0 on Clutch</li></ul>

<p>We look at record types together with the layouts, picklists, flows
and reports that depend on them. That way a change in one place doesn't
quietly break another.</p>

<h2 id="conclusion">Conclusion: Use Record Types for Different
Processes, Not Different Screens</h2>

<p>Salesforce record types let one object handle different kinds of
records, each with its own business process, picklist values and page
layout. They are the right tool when the process or the allowed values
differ, and the wrong tool for hiding data or moving a few fields. Plan
them on paper, add values to the master picklist first, assign defaults
and layouts per profile, and refer to them by developer name in
automation. If your org has more record types than anyone can explain,
<a href="https://www.saasverse.in/contact-us">talk to Saasverse about a
record type review</a>. We reply within 24 hours.</p>

<div className="hsc-authorBox" id="author"><div><p className="hsc-authorLabel">About the author</p><p className="hsc-authorName"><strong>Poorvi Tailang</strong></p><p className="hsc-authorRole">Salesforce Developer, Saasverse</p><p>Poorvi is a Salesforce Developer who builds CRM solutions, enterprise
integrations and custom applications. She writes about Salesforce setup,
automation and development practice.</p></div></div>
<section id="faq"><h2>Frequently Asked Questions</h2><div className="hsc-faq">{faqs.map(([question, answer]) => <details key={question}><summary><h3>{question}</h3></summary><p>{answer}</p></details>)}</div></section>
      </article>
    </div>
    <BlogSlider />
    <CTASection />
  </div>;
}
