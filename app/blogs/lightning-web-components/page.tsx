import type { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import PageBanner from "@/app/components/PageBanner";
import CTASection from "@/app/components/Home/CTASection";
import BlogSlider from "@/app/components/BlogSlider";

const display = Bricolage_Grotesque({ variable: "--font-display", display: "swap", subsets: ["latin"] });
const text = Newsreader({ variable: "--font-text", display: "swap", subsets: ["latin"] });

const URL_PATH = "https://www.saasverse.in/blogs/lightning-web-components";
const TITLE = "What Are Lightning Web Components (LWC) in Salesforce?";
const DESCRIPTION = "Learn what Salesforce Lightning Web Components (LWC) are, how they differ from Aura, when to build one instead of a flow, and how to build your first LWC.";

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
    images: [{ url: "/images/blogs/lightning-web-components.webp", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/blogs/lightning-web-components.webp"] },
};

const toc = [
  { id: "what-is-lwc", label: "What are Lightning Web Components?" },
  { id: "use-cases", label: "What can you build with LWC?" },
  { id: "lwc-vs-aura", label: "LWC vs Aura: what is the difference?" },
  { id: "lwc-vs-flow", label: "Do you need an LWC or will a flow do?" },
  { id: "files", label: "What files make up a Lightning web component?" },
  { id: "data", label: "How does LWC get Salesforce data?" },
  { id: "build", label: "How to build your first Lightning web component" },
  { id: "checklist", label: "LWC review checklist" },
  { id: "conclusion", label: "Conclusion" },
  { id: "faq", label: "FAQ" }
];

const faqs = [
  [
    "What is LWC in Salesforce?",
    "LWC stands for Lightning Web Components, Salesforce's model for building custom user interface components with standard HTML, JavaScript and CSS. Each component is a reusable custom HTML element. Developers place them on record pages, home pages, app pages, flow screens and Experience Cloud sites when standard components can't give users the screen they need."
  ],
  [
    "Is LWC better than Aura?",
    "For new work, yes. Salesforce's developer guide says that when you have a choice between LWC and Aura, choose LWC. It is built on web standards and is lighter. Aura still works, and existing Aura components can stay until you have a reason to rebuild them, because both can run on the same page."
  ],
  [
    "Do I need to know JavaScript to build LWC?",
    "Yes. Lightning web components are written in HTML and modern JavaScript, with optional CSS. Admins can't build them with clicks, but once a developer exposes a component, admins can add it to pages in Lightning App Builder. If your team has no JavaScript skills, start with Flow and standard components instead."
  ],
  [
    "Can LWC call Apex?",
    "Yes. A Lightning web component can import an Apex method and call it with the wire service or imperatively. For wired calls, the method must be static, public or global, and annotated @AuraEnabled (cacheable=true). Any Apex class also needs a passing test class with at least 75% coverage before it can go to production."
  ],
  [
    "Can I use an LWC inside a flow?",
    "Yes. If the component's metadata file includes the lightning__FlowScreen target and isExposed is true, it appears in Flow Builder and can be added to a screen. This is a common pattern: the flow handles the steps, and the LWC handles one screen that standard flow components can't, such as a searchable picker."
  ],
  [
    "Can Aura and LWC work together?",
    "Yes, with one limit. Aura and Lightning web components can sit on the same page and work together, and an Aura component can contain an LWC. An LWC can't contain an Aura component. That is why teams moving away from Aura usually convert the small child components first and the parent last."
  ],
  [
    "Should we convert all our Aura components to LWC?",
    "Not all at once. Convert a component when you need to change it anyway, when it is slow, or when it blocks something you want to build. Start with child components, since Aura can contain LWC but not the other way round. Components that work and rarely change can wait."
  ],
  [
    "Can admins add an LWC to a page without code?",
    "Yes, once a developer has exposed it. When the metadata file sets isExposed to true and lists targets such as record, home or app pages, the component appears in Lightning App Builder. Admins can then drag it onto pages and set its properties without touching code."
  ]
];

export default function Page() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${URL_PATH}#article`, headline: "What Are Lightning Web Components (LWC)? How They Work, When to Use Them and How to Build One", description: DESCRIPTION, image: ["https://www.saasverse.in/images/blogs/lightning-web-components.webp"], author: { "@type": "Person", name: "Poorvi Tailang", jobTitle: "Salesforce Developer", worksFor: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" } }, publisher: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" }, datePublished: "2026-12-16", dateModified: "2026-12-16", mainEntityOfPage: URL_PATH, keywords: "Lightning Web Components, Salesforce LWC, LWC vs Aura, LWC vs Flow, Salesforce custom development" },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.saasverse.in/" }, { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.saasverse.in/blogs" }, { "@type": "ListItem", position: 3, name: "Lightning Web Components", item: URL_PATH }] },
  ];

  return <div className={`hsc-page ${display.variable} ${text.variable}`}>
    <style dangerouslySetInnerHTML={{ __html: CSS }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <PageBanner image="/images/banner/banner002.webp" title="What Are Lightning Web Components (LWC) in Salesforce?" description="Learn what Salesforce Lightning Web Components (LWC) are, how they differ from Aura, when to build one instead of a flow, and how to build your first LWC." />
    <div className="hsc-layout">
      <aside className="hsc-toc" aria-label="In this guide"><p className="hsc-tocTitle">In this guide</p><ol>{toc.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ol></aside>
      <article className="hsc-article">

<p className="hsc-kicker"> Development </p>

<h2>What Are Lightning Web Components (LWC)? How They Work, When to Use Them and How to Build One</h2>

<p className="byline"> By <a href="#author">Poorvi Tailang</a>, Salesforce Developer · Published 16 Dec 2026 · Updated 16 Dec 2026 · 9 min read </p>

<p>Lightning Web Components (LWC) is Salesforce's way of building custom screens and page components with standard HTML, JavaScript and CSS. Each component is a reusable custom HTML element that you can drop onto record pages, home pages, Experience Cloud sites and flow screens. When you have a choice, Salesforce says to pick LWC over Aura.</p>

<p>Standard Salesforce pages cover a lot, but sooner or later someone asks for a screen that doesn't exist: a quote summary that pulls from three objects, a one-click approval panel, a guided form that checks data as the user types. That is the point where teams look at Lightning Web Components. This guide explains what LWC is, what you can build with it, how it compares with Aura and Flow, how a component gets its data, and how to build and ship your first one safely.</p>

<div className="hsc-takeaways"><p className="hsc-takeaways-title">Key takeaways (checked 16 Dec 2026)</p><ul><li>LWC Developer Guide: Lightning web components are "custom HTML elements built using HTML and JavaScript."</li><li>LWC Developer Guide: "When you have a choice between LWC and Aura, choose LWC."</li><li>LWC Developer Guide (Aura Coexistence): Aura components can contain Lightning web components, but "Lightning web components can't contain Aura components."</li><li>LWC Developer Guide: to call Apex with <code>@wire</code>, the Apex method must be annotated <code>@AuraEnabled(cacheable=true)</code>.</li></ul></div>

<ul className="hsc-stats"><li><strong>3</strong><span>files every UI component needs: HTML, JavaScript, metadata config (LWC Developer Guide)</span></li><li><strong>75%</strong><span>minimum test coverage for any Apex the component calls (Apex Developer Guide)</span></li><li><strong>5</strong><span>units in the Trailhead Lightning Web Components Basics module (Trailhead)</span></li></ul>

<p className="hsc-kicker"> The Basics </p>

<h2 id="what-is-lwc">What Are Lightning Web Components?</h2>

<p>Lightning Web Components is a programming model for building Salesforce user interface components with web standards. A component is a custom HTML element with its own markup, JavaScript and optional styling, and you can reuse it across pages and apps.</p>

<p>The <a href="https://developer.salesforce.com/docs/platform/lwc/guide/get-started-introduction.html" rel="nofollow noopener" target="_blank">Lightning Web Components Developer Guide</a> explains that LWC "uses core Web Components standards" and that "most of the code you write is standard JavaScript and HTML." In practice that means three things:</p>

<ul><li><strong>Web developers pick it up quickly.</strong> If your team knows modern JavaScript, most of what they know carries over.</li><li><strong>It is light.</strong> The guide describes LWC as "lightweight", because the browser does much of the work natively instead of a heavy framework.</li><li><strong>It lives next to older code.</strong> LWC and Aura components "can coexist and interoperate on a page", so you don't need to rebuild everything at once.</li></ul>

<p className="hsc-kicker"> Use Cases </p>

<h2 id="use-cases">What Can You Build With LWC?</h2>

<p>You can build almost any custom piece of the Salesforce screen with LWC: record page panels, home page widgets, custom tabs, quick actions, utility bar items, flow screen inputs and Experience Cloud site components.</p>

<p>The developer guide lists where a component can be used, including Lightning App Builder, Experience Builder, Flow Builder, quick actions, custom tabs, the utility bar and the Lightning console. Typical jobs we see in orgs:</p>

<ul><li><strong>Record page panels</strong> that show data from related objects in one place, such as open cases, unpaid invoices and the last activity for an account.</li><li><strong>Guided forms</strong> that check values as the user types and save several records in one go.</li><li><strong>Flow screen components</strong> for steps a standard flow screen can't handle, like a searchable product picker.</li><li><strong>Customer and partner portal components</strong> on Experience Cloud sites.</li><li><strong>Integration screens</strong> that show live data from an outside system through Apex.</li></ul>

<p>Most of this work falls under <a href="https://www.saasverse.in/salesforce-custom-development-services">Salesforce custom development services</a>, where the design decisions made early decide how easy the component is to change later.</p>

<p className="hsc-kicker"> LWC vs Aura </p>

<h2 id="lwc-vs-aura">LWC vs Aura: What Is the Difference?</h2>

<p>Aura is Salesforce's older component framework. LWC is the newer model built on web standards, and Salesforce recommends it for new work. Both run in Lightning Experience and can sit on the same page.</p>

<div className="hsc-tableWrap"><table><colgroup><col style={{"width": "33%"}} /><col style={{"width": "33%"}} /><col style={{"width": "33%"}} /></colgroup><thead><tr className="header"><th>Question</th><th>Lightning Web Components</th><th>Aura components</th></tr></thead><tbody><tr className="odd"><td>Built on</td><td>Web standards: standard HTML and JavaScript</td><td>Salesforce's own framework</td></tr><tr className="even"><td>Salesforce guidance for new work</td><td>Choose LWC when you have a choice</td><td>Keep for existing components</td></tr><tr className="odd"><td>Can it contain the other?</td><td>No, an LWC can't contain an Aura component</td><td>Yes, Aura can contain an LWC</td></tr><tr className="even"><td>Same page as the other?</td><td>Yes, they coexist and interoperate</td><td>Yes</td></tr><tr className="odd"><td>Skills needed</td><td>Modern JavaScript, HTML, CSS</td><td>Aura syntax plus JavaScript</td></tr></tbody></table></div>

<p>The containment rule matters when you plan a move away from Aura. The <a href="https://developer.salesforce.com/docs/platform/lwc/guide/interop-intro.html" rel="nofollow noopener" target="_blank">Aura Coexistence page</a> says "Aura components can contain Lightning web components. However, the opposite doesn't apply." So you convert from the inside out: rebuild the small child components as LWC first, keep the Aura parent for now, and replace the parent last.</p>

<p className="hsc-kicker"> LWC vs Flow </p>

<h2 id="lwc-vs-flow">Do You Need an LWC or Will a Flow Do?</h2>

<p>Start with standard components and Flow. Build an LWC only when the screen needs behavior Flow screens can't give you, such as live search, complex layouts, instant checks as the user types or data from several sources at once.</p>

<p>A simple way to decide:</p>

<ul><li><strong>Use standard components</strong> when the data is on one record and the layout is a matter of fields and related lists.</li><li><strong>Use a screen flow</strong> when the job is a series of steps with simple inputs and an admin should be able to change it.</li><li><strong>Use an LWC</strong> when the user experience is the hard part, or when the same component will be reused on many pages.</li><li><strong>Use both</strong> when a flow handles the process and an LWC handles one tricky screen inside it. Flow Builder can host components that target flow screens.</li></ul>

<p>Our guide to <a href="https://www.saasverse.in/blogs/salesforce-flow">Salesforce Flow types and how to build a flow</a> covers the click-based side. Every LWC needs a developer to change it, so it should earn its place.</p>

<p className="hsc-kicker"> Structure </p>

<h2 id="files">What Files Make Up a Lightning Web Component?</h2>

<p>A component that shows something on screen needs three files in one folder: an HTML template, a JavaScript file and a metadata configuration file. A CSS file, an SVG icon, extra JavaScript files and Jest tests are optional.</p>

<p>Here is what each file does:</p>

<ul><li><strong>HTML file</strong> holds the template: what the user sees.</li><li><strong>JavaScript file</strong> holds the logic: properties, event handlers and calls for data.</li><li><strong>Metadata file (<code>componentName.js-meta.xml</code>)</strong> tells Salesforce where the component can be used. Set <code>isExposed</code> to <code>true</code> and add at least one target, such as <code>lightning__RecordPage</code>, <code>lightning__HomePage</code>, <code>lightning__AppPage</code>, <code>lightning__FlowScreen</code> or <code>lightningCommunity__Page</code>. If <code>isExposed</code> is <code>false</code>, the component doesn't show up in the builders.</li></ul>

<p>All files sit in a folder with the same name as the component. A component called <code>recentAccounts</code> lives in a <code>recentAccounts</code> folder with <code>recentAccounts.html</code>, <code>recentAccounts.js</code> and <code>recentAccounts.js-meta.xml</code>.</p>

<p className="hsc-kicker"> Data </p>

<h2 id="data">How Does LWC Get Salesforce Data?</h2>

<p>An LWC gets data in two ways: through the wire service and Lightning Data Service for standard record work, or by calling Apex methods when it needs custom queries or logic. Use the standard route first and Apex only when you need it.</p>

<p><strong>Wire service and Lightning Data Service.</strong> The wire service "provisions an immutable stream of data to the component", and records loaded through Lightning Data Service "are cached and shared across components". The <code>lightning/ui*Api</code> wire adapters respect object permissions, field-level security and sharing, so you get security checks without extra code. For create, update and delete, you call an imperative JavaScript function instead of the wire.</p>

<p><strong>Apex.</strong> When the data needs a custom query, LWC can import an Apex method and call it with <code>@wire</code> or imperatively. The <a href="https://developer.salesforce.com/docs/platform/lwc/guide/apex-wire-method.html" rel="nofollow noopener" target="_blank">LWC guide page on wiring Apex methods</a> says the method must be <code>static</code>, <code>global</code> or <code>public</code>, and annotated <code>@AuraEnabled(cacheable=true)</code>.</p>



<div className="hsc-callout"><p><strong>Need a custom component built or fixed?</strong> Saasverse developers build Lightning web components, convert old Aura and Visualforce screens, and write the Apex and tests behind them. You can <a href="https://www.saasverse.in/hire-salesforce-developers">hire Salesforce developers</a> for one component or as part of your team. We sign an NDA before we access your org and reply within 24 hours.</p></div>

<p className="hsc-kicker"> How To </p>

<h2 id="build">How to Build Your First Lightning Web Component</h2>

<p>Set up your tools, create the component folder, write the HTML and JavaScript, expose it in the metadata file, deploy it to a sandbox and add it to a page with Lightning App Builder. Then test it and move it to production.</p>

<ol type="1"><li><strong>Set up your tools.</strong> Most developers use Visual Studio Code with the Salesforce extensions and the Salesforce CLI, connected to a sandbox or scratch org.</li><li><strong>Create the component.</strong> Use the CLI or VS Code command to create a Lightning web component. It creates the folder and the three main files.</li><li><strong>Write the template</strong> in the HTML file. Use base components such as <code>lightning-card</code> and <code>lightning-button</code> before writing your own styling.</li><li><strong>Add the logic</strong> in the JavaScript file: properties, event handlers and data calls.</li><li><strong>Add Apex only if needed</strong>, with <code>@AuraEnabled(cacheable=true)</code> for wired reads and a test class for the Apex.</li><li><strong>Expose the component.</strong> In the <code>.js-meta.xml</code> file, set <code>isExposed</code> to <code>true</code> and add the targets where admins can use it.</li><li><strong>Deploy to a sandbox</strong> and drag the component onto a page in Lightning App Builder.</li><li><strong>Test with real users and real data</strong>, including users with fewer permissions and the mobile app if your team uses it.</li><li><strong>Move it to production</strong> with a change set, a DevOps tool or the CLI, together with the Apex class and its tests.</li></ol>

<p>If you use change sets, our guide to <a href="https://www.saasverse.in/blogs/salesforce-change-sets">Salesforce change sets and how to deploy them</a> covers the steps and the common errors. The <a href="https://trailhead.salesforce.com/content/learn/modules/lightning-web-components-basics" rel="nofollow noopener" target="_blank">Trailhead Lightning Web Components Basics module</a> is a good free starting point for new developers.</p>

<p className="hsc-kicker"> Checklist </p>

<h2 id="checklist">LWC Review Checklist</h2>

<p>Use this list before any Lightning web component goes to production.</p>

<ul className="hsc-checklist"><li> A standard component or screen flow could not do the job, and the reason is written down </li><li> Base Lightning components are used before custom HTML and CSS </li><li> Record reads use Lightning Data Service or wire adapters where possible </li><li> Apex methods called with <span className="citation">@wire</span> are cacheable and use with sharing </li><li> Every Apex class behind the component has a passing test class </li><li> The component was tested as a user with fewer permissions </li><li> Error states show a clear message, not a blank panel </li><li> Targets in the metadata file match where admins will actually use it </li></ul>

<p className="hsc-kicker"> Why Saasverse </p>

<h2 id="why-saasverse">Why Saasverse for Lightning Web Components Development?</h2>

<ul><li>Salesforce Partner with Navigator Expert status</li><li>50+ certified people across developer, admin, consultant and architect roles</li><li>120+ projects for 41 clients in 19 countries</li><li>ISO 27001 and Cyber Essentials Plus certified</li><li>Offices in Jaipur and Boston, rated 5.0 on Clutch</li></ul>

<p>We check first whether standard components or Flow can do the job. When a component is the right answer, we build it with base components, keep the Apex behind it tested, and hand over code your team can read and change.</p>

<h2 id="conclusion">Conclusion: Build an LWC When the Screen Is the Hard Part</h2>

<p>Lightning Web Components is Salesforce's recommended way to build custom screens, and it uses the HTML and JavaScript your developers already know. Use standard components and Flow first. Build an LWC when the user experience needs more than clicks can give, reuse it across pages, let Lightning Data Service handle record data, and keep any Apex behind it cacheable and tested. If you are moving off Aura, convert child components first. If you need Lightning web components built, reviewed or converted, <a href="https://www.saasverse.in/contact-us">talk to Saasverse about your Salesforce development</a>. We reply within 24 hours.</p>

<section id="faq"><h2>Frequently Asked Questions</h2><div className="hsc-faq">{faqs.map(([question, answer]) => <details key={question}><summary><h3>{question}</h3></summary><p>{answer}</p></details>)}</div></section>

      </article>
    </div>
    <BlogSlider />
    <CTASection />
  </div>;
}
