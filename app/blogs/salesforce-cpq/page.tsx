import type { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import PageBanner from "@/app/components/PageBanner";
import CTASection from "@/app/components/Home/CTASection";
import BlogSlider from "@/app/components/BlogSlider";

const display = Bricolage_Grotesque({ variable: "--font-display", display: "swap", subsets: ["latin"] });
const text = Newsreader({ variable: "--font-text", display: "swap", subsets: ["latin"] });

const URL_PATH = "https://www.saasverse.in/blogs/salesforce-cpq";
const TITLE = "What Is Salesforce CPQ? Features and End of Sale Explained";
const DESCRIPTION = "Learn what Salesforce CPQ is, how configure, price, quote works, its main features, what end of sale means, and how CPQ compares with Revenue Cloud.";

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
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL_PATH, type: "article", siteName: "Saasverse", images: [{ url: "/images/blogs/salesforce-cpq.webp", width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/blogs/salesforce-cpq.webp"] },
};

const toc = [
  { id: "what-is-cpq", label: "What is Salesforce CPQ?" },
  { id: "how-it-works", label: "How does Salesforce CPQ work?" },
  { id: "features", label: "What are the main Salesforce CPQ features?" },
  { id: "end-of-sale", label: "Is Salesforce CPQ being retired?" },
  { id: "cpq-vs-revenue-cloud", label: "Salesforce CPQ vs Revenue Cloud: what is the difference?" },
  { id: "standard-quotes", label: "Do you need CPQ or are standard quotes enough?" },
  { id: "existing-customers", label: "What should existing CPQ customers do now?" },
  { id: "checklist", label: "CPQ health checklist" },
  { id: "conclusion", label: "Conclusion" },
  { id: "faq", label: "FAQ" }
];

const faqs = [
  ["What does CPQ stand for in Salesforce?", "CPQ stands for configure, price, quote. In Salesforce it means software that helps reps choose the right products and options, calculate prices and discounts automatically, and produce a quote document for approval and signature. Salesforce CPQ is the managed package that does this inside Salesforce, working from the opportunity and price book."],
  ["Is Salesforce CPQ end of life?", "No. Salesforce says CPQ is end of sale, not end of life, and it has not announced an end-of-life date. Existing customers can keep using CPQ, buy more users, renew their licenses and get support. New customers can't buy it. Salesforce points them to Revenue Cloud instead."],
  ["Can I still buy Salesforce CPQ?", "Only if you are an existing customer. Salesforce stopped selling new Salesforce CPQ licenses to new customers, but current customers can still buy additional users and renew. If your company has never had CPQ, your Salesforce account team will offer Revenue Cloud for new quoting projects."],
  ["What replaced Salesforce CPQ?", "Revenue Cloud replaced it for new customers. Salesforce names Revenue Cloud Advanced as the successor to CPQ. Revenue Cloud covers pricing, quoting, contracting, orders and billing on one data model, while CPQ was a managed package focused mainly on quoting, contracts, renewals and amendments."],
  ["Is Salesforce CPQ part of Sales Cloud?", "No. Salesforce CPQ is a separate managed package installed on top of Salesforce and licensed separately. It works with Sales Cloud objects such as opportunities, products and price books. Sales Cloud on its own includes standard quotes, which suit simpler product lists with mostly fixed prices."],
  ["Should we move from CPQ to Revenue Cloud now?", "Not necessarily right away. CPQ is still supported and Salesforce lets you migrate on your own timeline. Start by cleaning up your CPQ setup and writing down your pricing logic. Move when you hit a real trigger, such as a new product line, a major renewal or a feature only Revenue Cloud offers."],
  ["What is SBQQ in Salesforce?", "SBQQ is the namespace of the Salesforce CPQ managed package. CPQ objects and fields carry the SBQQ__ prefix, and developers call its APIs through the global Apex class SBQQ.ServiceRouter. If you see SBQQ fields in your org, Salesforce CPQ is installed, even if nobody uses it any more."],
  ["Can CPQ and Revenue Cloud run at the same time?", "Yes. Salesforce supports running CPQ and Revenue Cloud in parallel. Many teams keep existing contracts and renewals in CPQ while new products start in Revenue Cloud, then move the rest in stages. Plan carefully which system owns each product, so reps don't quote the same thing in two places."]
];

export default function Page() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${URL_PATH}#article`, headline: "What Is Salesforce CPQ? How It Works, Key Features and What End of Sale Means for You", description: DESCRIPTION, image: ["https://www.saasverse.in/images/blogs/salesforce-cpq.webp"], author: { "@type": "Person", name: "Poorvi Tailang", jobTitle: "Salesforce Developer", worksFor: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" } }, publisher: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" }, datePublished: "2026-12-17", dateModified: "2026-12-17", mainEntityOfPage: URL_PATH, keywords: "Salesforce CPQ, Configure Price Quote, Revenue Cloud, Salesforce quoting" },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.saasverse.in/" }, { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.saasverse.in/blogs" }, { "@type": "ListItem", position: 3, name: "Salesforce CPQ", item: URL_PATH }] },
  ];

  return <div className={`hsc-page ${display.variable} ${text.variable}`}>
    <style dangerouslySetInnerHTML={{ __html: CSS }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <PageBanner image="/images/banner/banner002.webp" title="What Is Salesforce CPQ? How It Works, Key Features and What End of Sale Means for You" description="Learn what Salesforce CPQ is, how configure, price, quote works, its main features, what end of sale means, and how CPQ compares with Revenue Cloud." />
    <div className="hsc-layout">
      <aside className="hsc-toc" aria-label="In this guide"><p className="hsc-tocTitle">In this guide</p><ol>{toc.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ol></aside>
      <article className="hsc-article">
<p className={"hsc-kicker"}>
Sales
</p>

<h2>What Is Salesforce CPQ? How It Works, Key Features and What End of Sale Means for You</h2>

<p className={"byline"}>
By <a href={"#author"}>Poorvi Tailang</a>, Salesforce Developer ·
Published 17 Dec 2026 · Updated 17 Dec 2026 · 9 min read
</p>

<p>Salesforce CPQ (configure, price, quote) is a Salesforce add-on that
helps sales reps build accurate quotes: pick the right products and
options, apply the right prices and discounts, and send a quote document
for approval and signature. It is now end of sale for new customers, but
existing customers keep full support.</p>

<p>Most quoting problems start small. A rep copies last month's quote,
forgets that a product needs an add-on, gives a discount nobody
approved, and finance finds out after the contract is signed. Salesforce
CPQ was built to stop that by putting product rules, prices and
approvals inside the quote itself. This guide explains what Salesforce
CPQ is, how it works, its main features, what "end of sale" really
means, how it compares with Revenue Cloud, and what to do if you already
run it.</p>

<div className={"hsc-takeaways"}><p><strong>Key takeaways (checked 17 Dec 2026):</strong></p><ul><li>Salesforce: "Salesforce is no longer selling new Salesforce CPQ
licenses to new customers."</li><li>Salesforce: CPQ is "end of sale, not end of life", and "Salesforce
has not announced an end-of-life date for CPQ."</li><li>Salesforce: existing customers can keep using CPQ, buy additional
users, renew licenses and receive support. The successor is Revenue
Cloud Advanced.</li><li>Salesforce research: quote creation takes 17% of sales time, the top
non-customer-facing task in sales.</li></ul></div>

<div className={"hsc-stats"}><div className={"hsc-stat"}><strong>17%</strong><span>of sales time goes on creating quotes
(Salesforce research)</span></div><div className={"hsc-stat"}><strong>End of sale</strong><span>not end of life: no end-of-life date
announced (Salesforce, July 2026)</span></div><div className={"hsc-stat"}><strong>Parallel</strong><span>Salesforce supports running CPQ and
Revenue Cloud side by side (Salesforce)</span></div></div>

<p className={"hsc-kicker"}>
The Basics
</p>

<h2 id={"what-is-cpq"}>What Is Salesforce CPQ?</h2>

<p>Salesforce CPQ is quoting software that runs inside Salesforce. It
lets reps configure products, apply pricing rules and discounts, and
produce a quote document, all on the opportunity they already work
from.</p>

<p>Salesforce's own
<a href={"https://www.salesforce.com/sales/cpq/what-is-cpq/"} target={"_blank"} rel={"nofollow noopener"}>guide
to what CPQ is</a> describes CPQ as "a component of quote-to-cash" and
lists features such as "product catalog management, guided selling,
bundling, and discount controls." The same page says quote creation
consumes 17% of sales time, which is why companies with large catalogs
or complex pricing usually look at CPQ first.</p>

<p>Three things set Salesforce CPQ apart from basic quoting:</p>

<ul><li><strong>It knows your product rules.</strong> It can require, hide
or suggest products, so a rep can't sell a part without the license it
depends on.</li><li><strong>It knows your pricing.</strong> List prices, volume tiers,
partner discounts and term-based pricing are calculated for the rep, not
typed in.</li><li><strong>It carries the deal forward.</strong> An accepted quote can
become a contract, an order, and later a renewal or an amendment.</li></ul>

<p className={"hsc-kicker"}>
How It Works
</p>

<h2 id={"how-it-works"}>How Does Salesforce CPQ Work?</h2>

<p>A rep creates a quote from an opportunity, adds products through a
guided product picker, lets CPQ calculate the price, sends it for
approval if a discount crosses a limit, and generates a quote document
for the customer. When the deal closes, the quote can turn into a
contract and an order.</p>

<p>Here is the usual flow, step by step:</p>

<ol><li><strong>Create the quote</strong> from an open opportunity. The
quote links to the account and the price book.</li><li><strong>Configure the products.</strong> Pick a bundle, then choose
its options. Product rules block combinations that don't work and add
items that must go together.</li><li><strong>Calculate the price.</strong> Price rules, discount
schedules and any partner or contract pricing run automatically.</li><li><strong>Adjust discounts</strong> within the limits your sales
leaders set.</li><li><strong>Send for approval</strong> when a discount or term crosses a
threshold. Approvals can be routed in stages to the right managers.</li><li><strong>Generate the quote document</strong> from a template with
your branding, terms and line items.</li><li><strong>Sync to the opportunity</strong> so pipeline and forecast
show the quoted amount.</li><li><strong>Close the deal</strong> and create the contract and order
from the accepted quote.</li><li><strong>Renew or amend later</strong> from the contract, so the next
quote starts with what the customer already owns.</li></ol>

<p>Under the hood, Salesforce CPQ is a managed package installed on top
of Salesforce. The
<a href={"https://developer.salesforce.com/docs/atlas.en-us.cpq_dev_api.meta/cpq_dev_api/cpq_api_get_started.htm"} target={"_blank"} rel={"nofollow noopener"}>Salesforce
CPQ developer guide</a> calls its global Apex class
<code>SBQQ.ServiceRouter</code> "a single entry point for all API
calls", and offers a Quote API, a Configuration API to "configure and
price product bundles", a Contract API to "amend and renew CPQ quotes"
and an API that "creates and saves a CPQ quote document." That
<code>SBQQ</code> prefix is why CPQ fields and objects in your org start
with <code>SBQQ__</code>.</p>

<p className={"hsc-kicker"}>
Features
</p>

<h2 id={"features"}>What Are the Main Salesforce CPQ Features?</h2>

<p>The main Salesforce CPQ features are product bundles and options,
product rules, price rules, discount schedules, approvals, quote
templates, and contracts with renewals and amendments. Most orgs use
only a few of them well.</p>

<div className={"hsc-tableWrap"}><table><colgroup><col /><col /><col /></colgroup><thead><tr className={"header"}><th>Feature</th><th>What it does</th><th>Example</th></tr></thead><tbody><tr className={"odd"}><td>Bundles and options</td><td>Groups products that are sold together and lets reps choose
options</td><td>A software plan with required onboarding and optional add-on
modules</td></tr><tr className={"even"}><td>Product rules</td><td>Checks, hides or adds products based on what is already on the
quote</td><td>Block a premium add-on unless the premium plan is selected</td></tr><tr className={"odd"}><td>Price rules</td><td>Changes prices or fields automatically when conditions are met</td><td>Set a minimum price for a product sold in a certain region</td></tr><tr className={"even"}><td>Discount schedules</td><td>Applies discounts by quantity or term</td><td>Lower unit price as license count goes up</td></tr><tr className={"odd"}><td>Approvals</td><td>Sends quotes to managers when discounts or terms cross a limit</td><td>Discounts above a set level go to the sales director</td></tr><tr className={"even"}><td>Quote templates</td><td>Produces a branded quote document from the quote lines</td><td>PDF with line items, terms and signature block</td></tr><tr className={"odd"}><td>Contracts, renewals, amendments</td><td>Tracks what the customer owns and quotes changes against it</td><td>Add users mid-term with prorated pricing</td></tr></tbody></table></div>

<p>Advanced Approvals is a separate package that works with CPQ, and the
developer guide lets you customize it through its own API. Custom
pricing logic can also be added with code, which Salesforce's comparison
page lists as "custom scripts (QCP/PSP)". Every extra rule and script
adds to calculation time, so keep them to what the business really
needs.</p>

<p className={"hsc-kicker"}>
Status
</p>

<h2 id={"end-of-sale"}>Is Salesforce CPQ Being Retired?</h2>

<p>No, not yet. Salesforce CPQ is end of sale, not end of life. New
customers can't buy it, but existing customers can keep using it, add
users, renew and get support, and no end-of-life date has been
announced.</p>

<p>Salesforce's
<a href={"https://www.salesforce.com/sales/cpq/end-of-life/"} target={"_blank"} rel={"nofollow noopener"}>Salesforce
CPQ end of sale page</a> (published July 2026) states that "Salesforce
is no longer selling new Salesforce CPQ licenses to new customers" and
that "Salesforce has not announced an end-of-life date for CPQ." The
successor it names is Revenue Cloud Advanced, part of the Revenue Cloud
suite. Salesforce's main CPQ page adds that existing customers "can
migrate to Revenue Cloud on their own timeline."</p>

<p>What this means in plain terms:</p>

<ul><li><strong>If you run CPQ today,</strong> nothing breaks tomorrow. Your
quotes, rules and contracts keep working.</li><li><strong>If you are buying now,</strong> CPQ is not an option. New
quoting projects on Salesforce go to Revenue Cloud.</li><li><strong>If you plan your roadmap,</strong> expect fewer new features
in CPQ and most new work in Revenue Cloud, and plan a move when it suits
your business.</li></ul>

<p className={"hsc-kicker"}>
Comparison
</p>

<h2 id={"cpq-vs-revenue-cloud"}>Salesforce CPQ vs Revenue Cloud: What Is
the Difference?</h2>

<p>Salesforce CPQ is a managed package focused on quoting. Revenue Cloud
is Salesforce's newer platform that covers the whole quote-to-cash
process on one data model, and it is what Salesforce now sells for new
quoting projects.</p>

<div className={"hsc-tableWrap"}><table><colgroup><col /><col /><col /></colgroup><thead><tr className={"header"}><th>Question</th><th>Salesforce CPQ</th><th>Revenue Cloud</th></tr></thead><tbody><tr className={"odd"}><td>How it is built</td><td>Managed package installed on top of Salesforce</td><td>Built on the Salesforce platform, with pricing and quoting logic in
APIs</td></tr><tr className={"even"}><td>Can new customers buy it?</td><td>No, end of sale</td><td>Yes</td></tr><tr className={"odd"}><td>Support for existing users</td><td>Fully supported, renewals and extra users allowed</td><td>Yes</td></tr><tr className={"even"}><td>Scope</td><td>Configure, price, quote, plus contracts, renewals and
amendments</td><td>Pricing, quoting, contracting, orders and billing on one data
model</td></tr><tr className={"odd"}><td>Bundles</td><td>SKU-based bundles and options</td><td>Unified product catalog with a product configurator</td></tr><tr className={"even"}><td>Custom pricing</td><td>Price rules, custom scripts, custom code</td><td>Pricing and configuration through APIs</td></tr><tr className={"odd"}><td>Can they run together?</td><td>Yes, Salesforce supports running them in parallel</td><td>Yes</td></tr></tbody></table></div>

<p>The parallel option matters. You don't have to switch everything on
one weekend. Many teams can keep existing contracts and renewals in CPQ
and start new product lines in Revenue Cloud, then move the rest in
stages.</p>

<p className={"hsc-kicker"}>
Fit Check
</p>

<h2 id={"standard-quotes"}>Do You Need CPQ or Are Standard Quotes
Enough?</h2>

<p>Standard Salesforce quotes are enough if you sell a short list of
products at mostly fixed prices. You need a CPQ tool when products
depend on each other, prices change by volume, term or customer, or
discounts need tiered approvals.</p>

<p>Signs you have outgrown standard quotes:</p>

<ul><li>Reps keep a spreadsheet next to Salesforce to work out prices.</li><li>Quotes go out with missing add-ons or products that don't work
together.</li><li>Discounts are approved by email, with no record in Salesforce.</li><li>Renewals start from a blank quote because nobody knows what the
customer owns.</li></ul>

<p>If none of these sound familiar, standard quotes in Sales Cloud with
good price books may be all you need. Our overview of <a href={"https://www.saasverse.in/blogs/salesforce-sales-cloud-blog"}>Salesforce
Sales Cloud features</a> explains what comes out of the box, and a
well-planned <a href={"https://www.saasverse.in/salesforce-sales-cloud"}>Salesforce Sales
Cloud implementation</a> often fixes quoting problems before any add-on
is needed. Simple approval steps can also be handled with <a href={"https://www.saasverse.in/blogs/salesforce-flow"}>Salesforce
Flow</a>.</p>

<div className={"hsc-callout"}><p><strong>Running Salesforce CPQ or planning a move?</strong> Saasverse
reviews CPQ setups, cleans up slow rules and broken renewals, and plans
moves from CPQ to Revenue Cloud product by product. See our <a href={"https://www.saasverse.in/salesforce-cpq-implementation"}>Salesforce
CPQ implementation services</a>. We sign an NDA before we access your
org and reply within 24 hours.</p></div>

<p className={"hsc-kicker"}>
Next Steps
</p>

<h2 id={"existing-customers"}>What Should Existing CPQ Customers Do
Now?</h2>

<p>Keep CPQ running, clean it up, and plan your Revenue Cloud move on
your own schedule. A tidy CPQ setup is cheaper to run today and far
easier to move later.</p>

<ol><li><strong>List what you actually use:</strong> bundles, product rules,
price rules, discount schedules, templates, approvals and any custom
scripts.</li><li><strong>Remove what nobody uses.</strong> Inactive rules and old
templates still slow calculation and confuse the next person.</li><li><strong>Check renewals and amendments</strong> on a few real
contracts. These are where data problems show up first.</li><li><strong>Write down your pricing logic</strong> in plain language, so
it can be rebuilt anywhere.</li><li><strong>Talk to your Salesforce account team</strong> about
licensing, renewal terms and Revenue Cloud options.</li><li><strong>Pick a starting point</strong> for Revenue Cloud, such as
one new product line, and run it in parallel.</li><li><strong>Move the rest in stages,</strong> testing quotes, contracts
and orders in a sandbox before each step.</li></ol>

<p className={"hsc-kicker"}>
Checklist
</p>

<h2 id={"checklist"}>CPQ Health Checklist</h2>

<p>Use this list once a quarter, or before any change to your quoting
setup.</p>

<ul className={"hsc-checklist"}><li>
Every active price rule and product rule has an owner and a written
reason
</li><li>
Quote calculation finishes quickly on your largest real quote
</li><li>
Discount limits match what sales leaders actually approve
</li><li>
Approval history is visible on the quote, not in email
</li><li>
Quote templates show current terms and branding
</li><li>
Renewal quotes start from the contract, with correct products and prices
</li><li>
Custom scripts are stored in version control and tested in a sandbox
</li><li>
A written plan exists for when and how you will move to Revenue Cloud
</li></ul>

<p className={"hsc-kicker"}>
Why Saasverse
</p>

<h2 id={"why-saasverse"}>Why Saasverse for Salesforce CPQ?</h2>

<ul><li>Salesforce Partner with Navigator Expert status</li><li>50+ certified people across developer, admin, consultant and
architect roles</li><li>120+ projects for 41 clients in 19 countries</li><li>ISO 27001 and Cyber Essentials Plus certified</li><li>Offices in Jaipur and Boston, rated 5.0 on Clutch</li></ul>

<p>We start by reading your quotes the way your reps and finance team
do. Then we fix what slows them down, write the pricing logic down in
plain language, and help you decide when a move to Revenue Cloud makes
sense.</p>

<h2 id={"conclusion"}>Conclusion: Salesforce CPQ Still Works, but Plan
Your Next Step</h2>

<p>Salesforce CPQ helps reps configure products, price them correctly
and send approved quotes from inside Salesforce. It is end of sale for
new customers, not end of life, so existing users keep full support and
can move to Revenue Cloud on their own timeline. Use the time well:
clean up your rules, check renewals, write down your pricing logic and
pick a first step for Revenue Cloud. If you want help reviewing your CPQ
setup or planning the move, <a href={"https://www.saasverse.in/contact-us"}>talk to Saasverse about your
Salesforce CPQ setup</a>. We reply within 24 hours.</p>
<section id="faq"><h2>Frequently Asked Questions</h2><div className="hsc-faq">{faqs.map(([question, answer]) => <details key={question}><summary><h3>{question}</h3></summary><p>{answer}</p></details>)}</div></section>
      </article>
    </div>
    <BlogSlider />
    <CTASection />
  </div>;
}
