import type { Metadata } from "next";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import PageBanner from "@/app/components/PageBanner";
import CTASection from "@/app/components/Home/CTASection";
import BlogSlider from "@/app/components/BlogSlider";

const display = Bricolage_Grotesque({ variable: "--font-display", display: "swap", subsets: ["latin"] });
const text = Newsreader({ variable: "--font-text", display: "swap", subsets: ["latin"] });

const URL_PATH = "https://www.saasverse.in/blogs/salesforce-page-layouts";
const TITLE = "Salesforce Page Layouts: How to Edit and Assign Them";
const DESCRIPTION = "What do Salesforce page layouts control? Learn to edit a layout, assign it by profile and record type, and when to use Lightning pages or Dynamic Forms.";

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
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL_PATH, type: "article", siteName: "Saasverse", images: [{ url: "/images/blogs/salesforce-page-layouts.webp", width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/blogs/salesforce-page-layouts.webp"] },
};

const toc = [
  {
    "id": "what-is",
    "label": "What is a page layout in Salesforce?"
  },
  {
    "id": "compare",
    "label": "Page layout vs Lightning page vs compact layout"
  },
  {
    "id": "security",
    "label": "Is a page layout a security setting?"
  },
  {
    "id": "edit",
    "label": "How to edit a page layout"
  },
  {
    "id": "assign",
    "label": "How to assign page layouts"
  },
  {
    "id": "dynamic-forms",
    "label": "Should you move to Dynamic Forms?"
  },
  {
    "id": "checklist",
    "label": "Page layout checklist"
  },
  {
    "id": "conclusion",
    "label": "Conclusion"
  },
  {
    "id": "faq",
    "label": "FAQ"
  }
];

const faqs = [
  [
    "What is a page layout in Salesforce?",
    "A page layout is the arrangement of fields, buttons, quick actions and related lists on a Salesforce record. It also sets whether each field on that page is editable, required or read-only. An object can have several layouts, and each user sees one based on their profile and, if used, the record's type."
  ],
  [
    "What is the difference between a page layout and a Lightning record page?",
    "A page layout controls the record detail fields, buttons and related lists. A Lightning record page, built in the Lightning App Builder, controls which components appear on the page and where they sit. In Lightning Experience the two work together, and the record detail component usually shows the fields from the assigned page layout."
  ],
  [
    "How do I assign a page layout to a profile?",
    "From the object in Object Manager, open Page Layouts, click Page Layout Assignment and then Edit Assignment. Select the profile, or the profile and record type cell in the matrix, choose the layout from the list and save. Then use the field accessibility grid to check what each profile can see."
  ],
  [
    "Does hiding a field on a page layout make it secure?",
    "No. Removing a field from a page layout only hides it on that record page. If field-level security still gives the user access, the value can appear in reports, list views, search or integrations. Use field-level security on profiles and permission sets to control access, and layouts to control placement."
  ],
  [
    "What is a compact layout in Salesforce?",
    "A compact layout sets the key fields shown in the highlights panel at the top of a record in Lightning Experience and on mobile. It is separate from the page layout, so changing one doesn't change the other. Pick fields people need at a glance, such as status, owner and phone number."
  ],
  [
    "How many page layouts can an object have?",
    "An object can have more than one page layout, and many orgs use one per team or record type. Fewer is easier to maintain, because every new field must be added to each layout that needs it. If two layouts differ by only a few fields, Dynamic Forms visibility rules may replace one of them."
  ],
  [
    "What are Dynamic Forms in Salesforce?",
    "Dynamic Forms lets you move the fields and sections from a page layout onto a Lightning record page as separate components. You can then place them anywhere on the page and show or hide them with visibility rules. Start the move with Upgrade Now on the record detail in the Lightning App Builder."
  ],
  [
    "Which Salesforce editions include page layouts?",
    "Salesforce Help lists page layouts as available in all editions. Record types, which let you assign different layouts by type of record, are available in Professional, Enterprise, Performance, Unlimited and Developer Editions. Admins need permission to customize the application to create and assign layouts."
  ]
];

export default function Page() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${URL_PATH}#article`, headline: TITLE, description: DESCRIPTION, image: ["https://www.saasverse.in/images/blogs/salesforce-page-layouts.webp"], author: { "@type": "Person", name: "Poorvi Tailang", jobTitle: "Salesforce Developer", worksFor: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" } }, publisher: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" }, datePublished: "2026-12-30", dateModified: "2026-12-30", mainEntityOfPage: URL_PATH, keywords: "Salesforce page layouts, Lightning record page, Dynamic Forms" },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.saasverse.in/" }, { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.saasverse.in/blogs" }, { "@type": "ListItem", position: 3, name: TITLE, item: URL_PATH }] },
  ];
  return <div className={`hsc-page ${display.variable} ${text.variable}`}>
    <style dangerouslySetInnerHTML={{ __html: CSS }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <PageBanner image="/images/banner/banner002.webp" title={TITLE} description={DESCRIPTION} />
    <div className="hsc-layout">
      <aside className="hsc-toc" aria-label="In this guide"><p className="hsc-tocTitle">In this guide</p><ol>{toc.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ol></aside>
      <article className="hsc-article">

<p className="hsc-kicker">Salesforce Setup</p>
<h2>Salesforce Page Layouts: What They Control, How to Edit Them and How to Assign Them</h2>
<p className="hsc-byline">By <a href="#author">Poorvi Tailang</a>, Salesforce Developer · Published [Date] · Updated [Date] · 8 min read</p>
<p>A Salesforce page layout decides what users see on a record's detail area: which fields appear and in what order, which fields are required or read-only, which buttons and quick actions show, and which related lists sit below. Each object can have several layouts, and Salesforce picks one for each user based on their profile and the record type.</p>
<p>Most layout problems start small. A sales manager asks why reps can't see the renewal date, a support agent scrolls past 60 fields to find the one that matters, or a new field gets added to one layout and forgotten on the other three. This guide explains what Salesforce page layouts control, how to edit and assign them, how they differ from Lightning record pages and Dynamic Forms, and what they don't do, which is security.</p>

<div className="hsc-takeaways">
<p><strong>Key takeaways (checked 30 Dec 2026):</strong></p>
<ul>
<li>Page layouts are available in all Salesforce editions; record types are available in Professional, Enterprise, Performance, Unlimited and Developer Editions (Salesforce Help).</li>
<li>A user's profile decides which page layout they see. When an object uses record types, the combination of profile and record type decides it (Salesforce Help).</li>
<li>Each layout section can have 1, 2 or 3 columns, and a layout also stores its related lists, custom buttons and mobile action bar (Metadata API Developer Guide).</li>
<li>Lightning record pages are built in the Lightning App Builder and can be assigned by app, record type and profile (Trailhead).</li>
</ul>
</div>
<div className="hsc-stats">
<div className="hsc-stat"><strong>All</strong><span>Salesforce editions include page layouts (Salesforce Help)</span></div>
<div className="hsc-stat"><strong>1 to 3</strong><span>columns per layout section (Metadata API Developer Guide)</span></div>
<div className="hsc-stat"><strong>2</strong><span>things decide the layout a user sees: profile and record type (Salesforce Help)</span></div>
</div>
<p className="hsc-kicker">The Basics</p>
<h2 id="what-is">What Is a Page Layout in Salesforce?</h2>
<p>A page layout is the arrangement of fields, buttons, quick actions and related lists on a record. It also sets whether each field on that layout is required, read-only or editable.</p>
<p>Salesforce's <a href="https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_layout.htm" rel="nofollow noopener" target="_blank">Layout metadata reference</a> lists what a layout holds. It has sections "containing fields, s-controls, and custom links", custom buttons, a list of standard buttons to exclude, and related lists "listed in the order they appear in the user interface." Each field on a layout has a behavior: editable, required or read-only.</p>
<p>A layout has a few parts admins often miss:</p>
<ul>
<li><strong>Sections and columns.</strong> Each section can use 1, 2 or 3 columns. Blank spaces help line fields up so related values sit side by side.</li>
<li><strong>Related lists.</strong> You choose which lists of child records appear, their order and the columns each list shows.</li>
<li><strong>Mini page layout.</strong> Salesforce uses a mini layout in hover details, the console's mini view and event overlays.</li>
<li><strong>Mobile action bar.</strong> The layout stores the list of actions, and their order, that appear in the Salesforce mobile app.</li>
</ul>
<p>Every object can have more than one layout. A common setup has one layout for sales reps, a shorter one for support agents who only need contact details, and a fuller one for admins. Which layout a person sees depends on assignment, covered below. If you have several record types, our guide to <a href="https://www.saasverse.in/blogs/salesforce-record-types">Salesforce record types</a> explains how each type links to its own layout and picklist values.</p>
<p className="hsc-kicker">Comparison</p>
<h2 id="compare">Page Layout vs Lightning Record Page vs Compact Layout: What's the Difference?</h2>
<p>A page layout controls the record detail fields, buttons and related lists. A Lightning record page controls which components appear on the page and where. A compact layout controls the few key fields in the highlights panel at the top.</p>
<p>In Lightning Experience, a record page is built from both tools. Trailhead's unit on <a href="https://trailhead.salesforce.com/content/learn/modules/lex_customization/lex_customization_page_layouts" rel="nofollow noopener" target="_blank">customizing record pages</a> describes customizing records "using a combination of the Lightning App Builder and page layouts." It describes Lightning pages as "a collection of components arranged in regions on the page."</p>
<div className="table-wrap">
<table>
<thead>
<tr>
<th></th>
<th>Page layout</th>
<th>Lightning record page</th>
<th>Compact layout</th>
<th>Dynamic Forms</th>
</tr>
</thead>
<tbody>
<tr>
<td>Built in</td>
<td>Page layout editor (Object Manager)</td>
<td>Lightning App Builder</td>
<td>Object Manager</td>
<td>Lightning App Builder</td>
</tr>
<tr>
<td>Controls</td>
<td>Fields, required/read-only, buttons, quick actions, related lists</td>
<td>Components, tabs and regions on the page</td>
<td>Key fields in the record highlights panel</td>
<td>Individual fields and sections as components</td>
</tr>
<tr>
<td>Assigned by</td>
<td>Profile, or profile + record type</td>
<td>Org default, app, record type, profile, form factor</td>
<td>Record type</td>
<td>Part of the Lightning record page</td>
</tr>
<tr>
<td>Show or hide by condition</td>
<td>No</td>
<td>Component visibility</td>
<td>No</td>
<td>Field and section visibility rules</td>
</tr>
<tr>
<td>Works in Classic</td>
<td>Yes</td>
<td>No</td>
<td>No</td>
<td>No</td>
</tr>
</tbody>
</table>
</div>
<p>Trailhead splits the jobs clearly. The Lightning App Builder lets you "control which components appear on Lightning pages." The page layout editor lets you "control which standard and custom buttons appear on records and related lists," along with related lists and quick actions. Lightning pages can also be assigned to a form factor, desktop or phone, and they work in the Salesforce mobile app.</p>
<p>So when someone says "change the page," ask which part they mean. Moving a field is a layout job. Adding a chart or a tab is a Lightning page job. Changing the four fields at the top is a compact layout job.</p>
<p className="hsc-kicker">Security</p>
<h2 id="security">Is a Page Layout a Security Setting?</h2>
<p>No. A page layout shapes what appears on the record page. Field-level security, set on profiles and permission sets, decides whether a user can see or edit a field at all.</p>
<p>This matters because a field removed from a layout can still show up elsewhere. If field-level security allows it, a user may still see the value in a report, a list view, a search result or an integration. The same goes for read-only: marking a field read-only on a layout stops edits on that page, but it isn't the place to protect sensitive data.</p>
<p>Salesforce gives you a way to check both together. Its guide to <a href="https://help.salesforce.com/s/articleView?id=sf.layouts_assigning.htm&amp;type=5" rel="nofollow noopener" target="_blank">assigning page layouts</a> points to the field accessibility grid "to verify that users have the correct access to fields based on the page layout and field-level security." In Setup, enter Field Accessibility in the Quick Find box.</p>
<p>A simple rule works well: use field-level security to decide who may see a field, then use layouts to decide where it appears for the people who can. Our guide to <a href="https://www.saasverse.in/blogs/salesforce-permission-sets">Salesforce permission sets</a> covers how to grant field access without cloning profiles.</p>
<div className="cta-box">
<p><strong>Five layouts per object and nobody sure which one sales actually sees?</strong> Our <a href="https://www.saasverse.in/hire-salesforce-admin">Salesforce admin</a> team reviews your layouts, record types and field access, removes what's unused and documents what stays. We sign an NDA before we touch your org and reply within 24 hours.</p>
</div>
<p className="hsc-kicker">Step by Step</p>
<h2 id="edit">How to Edit a Page Layout in Salesforce</h2>
<p>Open Object Manager, choose the object, open Page Layouts, pick the layout, drag fields and related lists from the palette, set field properties, and save.</p>
<ol>
<li><strong>Agree what each team needs.</strong> List the fields people use daily and the ones they never touch. Fewer fields usually means cleaner data.</li>
<li><strong>Work in a sandbox.</strong> Layout changes take effect straight away for every user assigned to that layout.</li>
<li><strong>Open the layout.</strong> In Setup, click Object Manager, choose the object, click Page Layouts and select the layout.</li>
<li><strong>Add or move fields.</strong> Drag fields from the palette at the top into a section. Use sections with clear names, such as "Billing" or "Renewal".</li>
<li><strong>Set field properties.</strong> Double-click a field, or use its wrench icon, to make it required or read-only on this layout.</li>
<li><strong>Arrange buttons and quick actions.</strong> Keep only the actions people use. In Lightning Experience, quick actions appear in the Salesforce Mobile and Lightning Experience Actions section.</li>
<li><strong>Edit related lists.</strong> Drag related lists into the order people need, then set the columns and sort order for each.</li>
<li><strong>Check the mini page layout.</strong> Pick the few fields worth showing in hover details.</li>
<li><strong>Save and test.</strong> Click Save, then log in as a test user with each assigned profile, or use a teammate, and check the page on desktop and mobile.</li>
</ol>
<p>If the change also touches automation or integrations that read these fields, plan it like any other release. Layouts move between orgs as metadata, stored with a .layout extension, so they can go through change sets or your deployment tool with everything else.</p>
<p className="hsc-kicker">Assignment</p>
<h2 id="assign">How Do You Assign Page Layouts to Profiles and Record Types?</h2>
<p>Go to the object's Page Layouts, click Page Layout Assignment, then Edit Assignment. Pick a layout for each profile, or for each profile and record type combination.</p>
<p>Salesforce Help puts it simply: "A user's profile determines which page layout he or she sees." When an object uses record types, "the combination of the user's profile and the record type determine which page layout is displayed," and Salesforce shows a matrix with a layout selector for each pair.</p>
<ol>
<li>In Object Manager, open the object and click Page Layouts (or Record Types).</li>
<li>Click Page Layout Assignment.</li>
<li>Click Edit Assignment.</li>
<li>Select one or more cells in the matrix (hold Shift or Ctrl to select several).</li>
<li>Choose the layout from the "Page Layout To Use" list.</li>
<li>Save, then check with the field accessibility grid.</li>
</ol>
<p>Lightning record pages have their own assignment in the Lightning App Builder. Trailhead lists the options: make the page the org default, make it the default for specific Lightning apps, or assign it to a combination of apps, record types and profiles. The page layout still controls the record detail fields inside that page unless you move to Dynamic Forms.</p>
<p className="hsc-kicker">Dynamic Forms</p>
<h2 id="dynamic-forms">Should You Move From Page Layouts to Dynamic Forms?</h2>
<p>Consider Dynamic Forms when one long layout tries to serve everyone, or when fields should only appear under certain conditions. It moves fields and sections onto the Lightning record page, where you can show or hide them with rules.</p>
<p>Trailhead describes the change as a way to "migrate the fields and sections from your existing record pages into individual components." On a record page in the Lightning App Builder, you select the record detail and click Upgrade Now to start the Dynamic Forms migration wizard, then choose the layout to migrate from.</p>
<p>Once fields are components, you can place them in different tabs or regions and add visibility rules. A "Lost Reason" field can stay hidden until the stage is Closed Lost, for example, without a second layout.</p>
<p>Two cautions before you migrate. Dynamic Forms only works in Lightning Experience, so teams still using Classic will keep seeing the page layout. And the page layout still matters for buttons, related lists and some mobile behavior, so don't delete it after the move. Test the migrated page with each profile in a sandbox first.</p>
<p className="hsc-kicker">Checklist</p>
<h2 id="checklist">Salesforce Page Layout Checklist</h2>
<p>Run through this when you add a field, and review every layout once or twice a year.</p>
<ul className="checklist">
<li>Each layout has a clear owner and a name that says who it's for</li>
<li>Field-level security, not the layout, controls who can see sensitive fields</li>
<li>Required fields on the layout match your validation rules</li>
<li>New fields were added to every layout that needs them</li>
<li>Sections are named and the most-used fields sit at the top</li>
<li>Unused buttons, quick actions and related lists are removed</li>
<li>Assignments checked for every profile and record type pair</li>
<li>The page was tested on desktop and in the mobile app</li>
</ul>
<p className="hsc-kicker">Why Saasverse</p>
<h2 id="why-saasverse">Why Saasverse for Salesforce Admin and Setup Work?</h2>
<ul>
<li>Salesforce Partner with Navigator Expert status</li>
<li>50+ certified people across admin, developer, consultant and architect roles</li>
<li>120+ projects for 41 clients in 19 countries</li>
<li>ISO 27001 and Cyber Essentials Plus certified</li>
<li>Offices in Jaipur and Boston, rated 5.0 on Clutch</li>
</ul>
<p>We start by asking each team what they look at on a record every day. Then we tidy layouts, record types and field access together, so a change in one place doesn't break another. If your org needs a wider look, our <a href="https://www.saasverse.in/salesforce-consulting-company">Salesforce consulting company</a> page explains how an org review works.</p>
<h2 id="conclusion">Conclusion: Build Layouts Around What People Use</h2>
<p>Salesforce page layouts decide what users see on a record, from field order to required fields, buttons and related lists. Assign them by profile and record type, use Lightning record pages for components and Dynamic Forms when fields should appear only under certain conditions. Keep security in field-level security, not in the layout. Test every change with real profiles before users see it. If your layouts have grown faster than anyone can track, <a href="https://www.saasverse.in/contact-us">talk to Saasverse</a>. We reply within 24 hours.</p>



















<div className="hsc-authorBox" id="author"><div><p className="hsc-authorLabel">About the author</p><p className="hsc-authorName"><strong>Poorvi Tailang</strong></p><p className="hsc-authorRole">Salesforce Developer, Saasverse</p><p>Poorvi is a Salesforce Developer who builds CRM solutions, enterprise integrations and custom applications. She writes about Salesforce setup, data modeling, automation and development practice.</p></div></div>
<section id="faq"><h2>Frequently Asked Questions</h2><div className="hsc-faq">{faqs.map(([question, answer]) => <details key={question}><summary><h3>{question}</h3></summary><p>{answer}</p></details>)}</div></section>
      </article>
    </div>
    <BlogSlider />
    <CTASection />
  </div>;
}
