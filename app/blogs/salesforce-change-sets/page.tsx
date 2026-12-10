import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CTASection from "@/app/components/Home/CTASection";
import PageBanner from "@/app/components/PageBanner";
import BlogSlider from "@/app/components/BlogSlider";

const CSS = String.raw`
html { scroll-behavior: smooth; }

.hsc-page {
  --ink: #12182b;
  --muted: #4d566e;
  --paper: #ffffff;
  --wash: #f2f5fa;
  --line: #d9dfeb;
  --brand: #1b3a8f;
  --brand-deep: #0f2566;
  --saffron: #f0a30a;
  --measure: 40.5rem;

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
  max-width: 62rem;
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
  font-size: 0.95rem;
}
.hsc-tocTitle { font-weight: 700; margin: 0 0 0.5rem; }
.hsc-toc ol { margin: 0; padding-left: 1.2rem; list-style: decimal; }
.hsc-toc li { margin: 0.4rem 0; }
.hsc-toc a { color: var(--ink); text-decoration: none; }
.hsc-toc a:hover { color: var(--brand); text-decoration: underline; }

@media (min-width: 62rem) {
  .hsc-layout {
    display: grid;
    grid-template-columns: 15rem minmax(0, var(--measure));
    column-gap: 4rem;
    align-items: start;
  }
  .hsc-toc {
    position: sticky;
    top: 1.5rem;
    margin-bottom: 0;
    max-height: calc(100vh - 3rem);
    overflow-y: auto;
  }
}

/* Article */
.hsc-article section { scroll-margin-top: 1.5rem; margin-bottom: 3.25rem; counter-reset: step; }
.hsc-article h2 {
  font-size: clamp(1.55rem, 3vw, 2.05rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.015em;
  margin: 0 0 1rem;
  color: var(--brand-deep);
  text-wrap: balance;
}
.hsc-article h3 {
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.3;
  margin: 0 0 0.4rem;
}
.hsc-article p { margin: 0 0 1.1rem; }
.hsc-article a { color: var(--brand); text-underline-offset: 3px; }
.hsc-article a:hover { color: var(--brand-deep); }
.hsc-article :focus-visible,
.hsc-toc a:focus-visible,
.hsc-button:focus-visible {
  outline: 3px solid var(--saffron);
  outline-offset: 3px;
}

/* Stats */
.hsc-stats {
  list-style: none;
  margin: 1.5rem 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
}
.hsc-stats li {
  background: var(--paper);
  padding: 1.1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  margin: 0;
}
.hsc-stats strong {
  font-size: 1.9rem;
  font-weight: 700;
  line-height: 1.2;
  color: var(--brand);
}
.hsc-stats span {
  font-size: 0.95rem;
  line-height: 1.4;
  color: var(--muted);
}

/* Callout */
.hsc-callout {
  border-left: 4px solid var(--saffron);
  background: #fff8e6;
  padding: 1rem 1.25rem 0.1rem;
  margin: 1.75rem 0 0;
}

/* Image */
.hsc-figure {
  position: relative;
  aspect-ratio: 16 / 9;
  margin: 1.5rem 0;
  overflow: hidden;
  border: 1px solid var(--line);
}

/* Lists */
.hsc-plainList { padding-left: 1.4rem; margin: 0 0 1.25rem; list-style: disc; }
.hsc-plainList li { margin-bottom: 0.6rem; padding-left: 0.2rem; }
.hsc-plainList li::marker { color: var(--brand); font-weight: 700; }

/* Steps: numbered sequence */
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

/* Tables */
.hsc-tableWrap {
  overflow-x: auto;
  margin: 1.5rem 0;
  border: 1px solid var(--line);
}
.hsc-tableWrap table {
  width: 100%;
  min-width: 30rem;
  border-collapse: collapse;
  font-size: 0.95rem;
  line-height: 1.45;
}
.hsc-tableWrap th,
.hsc-tableWrap td {
  text-align: left;
  vertical-align: top;
  padding: 0.7rem 0.9rem;
  border-bottom: 1px solid var(--line);
}
.hsc-tableWrap thead th {
  background: var(--brand-deep);
  color: #fff;
  font-weight: 600;
  border-bottom: 0;
}
.hsc-tableWrap tbody th { font-weight: 700; color: var(--brand-deep); background: var(--wash); }
.hsc-tableWrap tbody tr:last-child > * { border-bottom: 0; }

/* CTA */
.hsc-cta {
  background: var(--brand-deep);
  color: #fff;
  padding: 1.75rem 1.5rem 1.5rem;
  margin-top: 2rem;
}
.hsc-cta p { color: #e6ecff; }
.hsc-button {
  display: inline-block;
  background: var(--saffron);
  color: var(--ink) !important;
  font-weight: 700;
  text-decoration: none !important;
  padding: 0.8rem 1.4rem;
  transition: background-color 0.15s ease;
}
.hsc-button:hover { background: #ffc03d; }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .hsc-button { transition: none; }
}

.hsc-item {
  border-top: 1px solid var(--line);
  padding: 0;
}
.hsc-item:last-of-type { border-bottom: 1px solid var(--line); margin-bottom: 1.25rem; }
.hsc-item summary {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.1rem 2.75rem 1.1rem 0;
  cursor: pointer;
  list-style: none;
  color: var(--ink);
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.4;
}
.hsc-item summary::-webkit-details-marker { display: none; }
.hsc-item summary::after {
  content: "+";
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 1.8rem;
  height: 1.8rem;
  display: grid;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--brand);
  font-size: 1.35rem;
  font-weight: 400;
  line-height: 1;
}
.hsc-item[open] summary::after { content: "−"; }
.hsc-item summary:hover { color: var(--brand); }
.hsc-item summary:focus-visible { outline: 3px solid var(--saffron); outline-offset: 3px; }
.hsc-item p { padding: 0 2.75rem 1rem 0; margin: 0; color: var(--muted); }
`;

const URL_PATH = "https://www.saasverse.in/blogs/salesforce-change-sets";
const TITLE = "Salesforce Change Sets: How They Work and Their Limits | Saasverse";
const DESCRIPTION =
  "Salesforce change sets explained: how outbound and inbound change sets work, how to deploy one, the 10,000 file limit and when to switch tools.";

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
    images: ["/images/blogs/salesforce-change-sets.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/blogs/salesforce-change-sets.webp"],
  },
};

type Item = { title: string; body: string };

const toc = [
  { id: "what-are-change-sets", label: "What are Salesforce change sets?" },
  { id: "which-orgs", label: "Which orgs can send change sets to each other?" },
  { id: "how-to-deploy", label: "How do you create and deploy a change set?" },
  { id: "limits", label: "What are the limits of change sets?" },
  { id: "why-deployments-fail", label: "Why do change set deployments fail?" },
  { id: "vs-other-tools", label: "Change sets vs other deployment tools" },
  { id: "checklist", label: "Change set deployment checklist" },
  { id: "conclusion", label: "Conclusion" },
  { id: "faq", label: "FAQ" },
];

const limits = {
  head: ["Limit", "What Salesforce Help says", "What to do about it"],
  rows: [
    ["Size", "Change sets are limited to 10,000 files", "Split large releases into smaller change sets with a clear deployment order"],
    ["Deletions and renames", "You can't use change sets to delete or rename components", "Delete or rename in the target org by hand, and write the step into the release plan"],
    ["Editing", "After upload, you can't edit, change or recall it", "Clone the change set, fix it and upload the copy"],
    ["Deployment", "Deployed as a whole, in a single transaction", "Validate first so one bad component doesn't block the rest at the last minute"],
    ["Rollback", "A successful deployment can't be rolled back", "Keep a copy of the old version and a plan to redeploy it"],
    ["Expiry", "Outbound change sets expire six months after upload", "Don't treat old change sets as your release history"],
    ["Related orgs", "Only orgs affiliated with the same production org", "Use a Metadata API based tool for unrelated orgs"],
    ["Dependencies view", "Only the first 2,500 dependencies are shown", "Keep change sets small enough to review properly"],
  ],
};

const deploymentFailures = {
  head: ["Error or symptom", "Usual cause", "Fix"],
  rows: [
    ["Component refers to something missing", "A field, object or class it depends on is not in the target org or the change set", "Add the dependency, clone and upload again"],
    ["Code coverage below 75%", "New or existing Apex tests don't cover enough code", "Write or fix unit tests in the sandbox before uploading"],
    ["Test failures", "Local tests fail against production data or settings", "Fix the tests or the code, then validate again"],
    ["Users can't see the new field", "Field access was not deployed with the change", "Add profile settings or assign a permission set after deployment"],
    ["Flow deployed but nothing happens", "Flows arrive inactive", "Activate the flow in the target org"],
    ["Field deleted in sandbox still exists in production", "Change sets don't delete components", "Delete it by hand in production"],
  ],
};

const toolComparison = {
  head: ["Need", "Change sets", "Lifecycle Center (formerly DevOps Center)", "Metadata API tools with source control"],
  rows: [
    ["Who uses it", "Admins, click based", "Admins and developers together", "Developers and release managers"],
    ["Version history", "None after six months", "Work items linked to source control", "Full history in source control"],
    ["Delete components", "No", "Through tracked changes", "Yes"],
    ["Unrelated orgs", "No", "No", "Yes"],
    ["Setup effort", "None", "Moderate", "Highest"],
  ],
};

const faqs: Item[] = [
  {
    title: "What is a change set in Salesforce?",
    body: "A change set is a group of setup changes, such as fields, layouts, flows and Apex code, sent from one Salesforce org to a connected org. The sending org creates an outbound change set; the receiving org sees it as an inbound change set and deploys it. Change sets carry metadata only, never records.",
  },
  {
    title: "What is the difference between outbound and inbound change sets?",
    body: "An outbound change set is the one you build and upload in the source org, usually a sandbox. Once uploaded, the target org sees it as an inbound change set. You validate and deploy the inbound change set in the target org, and the changes take effect only after deployment.",
  },
  {
    title: "Can you move data with a change set?",
    body: "No. Salesforce Help states that change sets don't contain data such as records. They only carry changes you can make in Setup. To move accounts, contacts or other records, use a data loading tool such as Data Loader after the metadata is deployed, so the fields exist first.",
  },
  {
    title: "Can you delete fields or components with a change set?",
    body: "No. Salesforce Help says you can't use change sets to delete or rename components. If you removed a field in the sandbox, delete it by hand in production after the release. Write these manual steps into your release checklist so they aren't forgotten on deployment day.",
  },
  {
    title: "How many components can a change set hold?",
    body: "Salesforce Help limits change sets to 10,000 files. In practice, keep each change set much smaller, grouped by feature or ticket. Smaller change sets are easier to review, validate and fix. If a release is large, split it and deploy in a clear order, dependencies first.",
  },
  {
    title: "Can you roll back a change set deployment?",
    body: "No. A change set deploys in a single transaction, so if anything fails, nothing is saved. But once a deployment succeeds, Salesforce Help says it can't be rolled back. Keep a copy of the previous version of each component and a plan to redeploy it if a release causes problems.",
  },
  {
    title: "Why did my change set deploy but the flow is not working?",
    body: "Active flows in a change set are deployed to the target org as inactive. Salesforce Help says to activate the flow manually after deployment. Add flow activation to your post-deployment checklist, and test the flow in production with a safe record once it is active.",
  },
  {
    title: "Should we stop using change sets?",
    body: "Not always. Change sets work well for small, occasional admin releases between a sandbox and production. Consider Lifecycle Center or source control based tools when several people change the org, releases are frequent, you need deletions or history, or you deploy between orgs that don't share a production org.",
  },
];

function DataTable({
  caption,
  data,
}: {
  caption: string;
  data: { head: string[]; rows: string[][] };
}) {
  return (
    <div className="hsc-tableWrap" role="region" aria-label={caption} tabIndex={0}>
      <table>
        <caption className="hsc-srOnly">{caption}</caption>
        <thead>
          <tr>
            {data.head.map((h, i) => (
              <th key={i} scope="col">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) =>
                c === 0 ? (
                  <th key={c} scope="row">{cell}</th>
                ) : (
                  <td key={c}>{cell}</td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Items({ items }: { items: Item[] }) {
  return (
    <>
      {items.map((it, index) => (
        <details className="hsc-item" key={it.title} open={index === 0}>
          <summary>{it.title}</summary>
          <p>{it.body}</p>
        </details>
      ))}
    </>
  );
}

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "Salesforce Change Sets: What They Are, How to Deploy Them and Where They Fall Short",
        description: DESCRIPTION,
        image: "https://www.saasverse.in/images/blogs/salesforce-change-sets.webp",
        mainEntityOfPage: URL_PATH,
        url: URL_PATH,
        inLanguage: "en-US",
        author: {
          "@type": "Person",
          name: "Poorvi Tailang",
          jobTitle: "Salesforce Developer",
          worksFor: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" },
        },
        publisher: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" },
        keywords: "salesforce change sets, change set in salesforce, outbound change set, inbound change set, salesforce deployment",
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.title,
          acceptedAnswer: { "@type": "Answer", text: faq.body },
        })),
      },
    ],
  };

  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageBanner
        image="/images/banner/banner002.webp"
        title="Salesforce Change Sets: What They Are, How to Deploy Them and Where They Fall Short"
        description="Learn how Salesforce outbound and inbound change sets move metadata between connected orgs, how to deploy them safely, and where their limits matter."
      />

      <div className="hsc-page">
        <div className="hsc-layout">
          <aside className="hsc-toc" aria-label="In this guide">
            <p className="hsc-tocTitle">In this guide</p>
            <ol>
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>{t.label}</a>
                </li>
              ))}
            </ol>
          </aside>

          <article className="hsc-article">
            <section>
              <h2>Move Salesforce configuration safely between orgs.</h2>
              <p>
                Salesforce change sets move configuration changes from one Salesforce org to another, usually from a sandbox to production. You build an outbound change set in the source org, upload it, then validate and deploy it as an inbound change set in the target org. They carry metadata only, never records, and work only between orgs linked to the same production org.
              </p>
              <p>
                Most admins meet change sets the first time a sandbox change has to reach production. It looks simple: tick a few components, click Upload. Then the deployment fails on a missing field, a flow arrives switched off, or someone realizes a field they deleted in the sandbox is still sitting in production. This guide explains how Salesforce change sets work, the exact steps, the limits that catch teams out, and when another deployment tool is the better choice.
              </p>
              <ul className="hsc-plainList">
                <li>Salesforce Help: change sets don't contain data, such as records, and can only carry changes you can make through the Setup menu.</li>
                <li>Salesforce Help: change sets are limited to 10,000 files, and you can't use them to delete or rename components.</li>
                <li>Salesforce Help: a change set deploys in a single transaction, and once a deployment completes successfully it can't be rolled back.</li>
                <li>Salesforce Help: deploying to production needs at least 75% Apex code coverage, and all local Apex tests run by default when the change set includes Apex classes or triggers.</li>
              </ul>
              <ul className="hsc-stats">
                <li><strong>10,000</strong><span>maximum files in one change set (Salesforce Help)</span></li>
                <li><strong>75%</strong><span>minimum Apex test coverage to deploy code to production (Salesforce Help)</span></li>
                <li><strong>6 months</strong><span>after upload, an outbound change set expires and is permanently deleted (Salesforce Help)</span></li>
              </ul>
            </section>

            <section id="what-are-change-sets">
              <h2>What Are Salesforce Change Sets?</h2>
              <p>
                A change set is a package of setup changes, such as fields, page layouts, flows and Apex classes, that you send from one Salesforce org to a connected org. In the sending org it is an outbound change set. In the receiving org it shows up as an inbound change set, which you then validate and deploy.
              </p>
              <p>
                The <a href="https://help.salesforce.com/s/articleView?id=platform.changesets.htm&amp;type=5" rel="nofollow noopener" target="_blank">Salesforce Help overview of change sets</a> describes them as a way to send customizations from one Salesforce org to another. Two rules shape everything else:
              </p>
              <ul className="hsc-plainList">
                <li><strong>Metadata only.</strong> A change set carries configuration and code. Accounts, contacts, price book entries and other records have to be moved separately, for example with a data loading tool.</li>
                <li><strong>Setup changes only.</strong> If you can't change it through the Setup menu, it can't travel in a change set. The list of supported components also varies by edition, so check that your component type is available before you plan around it.</li>
              </ul>
              <p>
                Change sets are available in Enterprise, Performance, Professional, Unlimited and Database.com editions. To build and upload one, a user needs the "Create and Upload Change Sets" permission. To deploy one, the user needs "Deploy Change Sets" and "Modify Metadata Through Metadata API Functions."
              </p>
            </section>

            <section id="which-orgs">
              <h2>Which Orgs Can Send Change Sets to Each Other?</h2>
              <p>
                Only orgs affiliated with the same production org can exchange change sets: production and its sandboxes, or two sandboxes created from that production org. You also need a deployment connection that allows the target org to receive changes from the source. You can't send a change set to an unrelated org.
              </p>
              <p>
                This is the first limit teams hit after an acquisition or when a partner works in a separate org. If the two orgs don't share a production org, change sets are not an option, and you need a Metadata API based tool instead.
              </p>
              <p>
                In practice, most teams use a simple path: developer sandbox for building, a partial copy or full sandbox for testing, then production. If you are still deciding which sandboxes you need, our guide to <Link href="/blogs/salesforce-sandbox">Salesforce sandbox types and limits</Link> explains what each one holds and how often it can be refreshed.
              </p>
            </section>

            <section id="how-to-deploy">
              <h2>How Do You Create and Deploy a Change Set?</h2>
              <p>
                Set up the deployment connection in the target org, build and upload an outbound change set in the source org, then validate and deploy the inbound change set in the target org. After deployment, finish the manual steps that change sets don't cover, such as activating flows.
              </p>
              <div className="hsc-step"><h3>Allow inbound changes in the target org.</h3><p>In the receiving org (often production), open Deployment Settings in Setup and allow inbound changes from the source sandbox.</p></div>
              <div className="hsc-step"><h3>Create the outbound change set.</h3><p>In the source org, go to Setup, Outbound Change Sets, click New, and give it a clear name and description, such as the ticket number and what it changes.</p></div>
              <div className="hsc-step"><h3>Add components.</h3><p>Add every field, layout, flow, class and other component the change needs.</p></div>
              <div className="hsc-step"><h3>Check dependencies.</h3><p>Use View/Add Dependencies. Salesforce Help says to add dependent components unless they already exist in every org where the change set will be deployed.</p></div>
              <div className="hsc-step"><h3>Add profile settings if needed.</h3><p>Profiles are not added as components. They are chosen in a separate setting, and only make sense alongside the components they give access to.</p></div>
              <div className="hsc-step"><h3>Upload.</h3><p>Choose the target org and upload. After upload you can't edit or recall the change set, so review it first.</p></div>
              <div className="hsc-step"><h3>Validate in the target org.</h3><p>Open Inbound Change Sets, find the change set and validate it. Validation checks the deployment without saving any changes, but it locks the components being deployed, so run it at a quiet time.</p></div>
              <div className="hsc-step"><h3>Deploy.</h3><p>Deploy the whole change set. You can't deploy single components from it.</p></div>
              <div className="hsc-step"><h3>Finish by hand.</h3><p>Activate flows, check picklist values, and make any deletions or renames directly in the target org.</p></div>
              <div className="hsc-callout">
                <p><strong>Tired of release day surprises?</strong> Our <Link href="/salesforce-support-and-maintenance-services">Salesforce support and maintenance services</Link> team can build, test and deploy your changes through a sandbox path with a written release checklist. We sign an NDA before we access your org and reply within 24 hours.</p>
              </div>
            </section>

            <section id="limits">
              <h2>What Are the Limits of Change Sets?</h2>
              <p>
                Change sets hold up to 10,000 files, can't delete or rename components, can't be edited after upload, deploy all or nothing, and can't be rolled back once a deployment succeeds. Uploaded change sets also expire six months after upload.
              </p>
              <p>
                The <a href="https://help.salesforce.com/s/articleView?id=platform.changesets_best_practices.htm&amp;type=5" rel="nofollow noopener" target="_blank">Salesforce change sets best practices page</a> and related Help topics list the limits that matter most day to day:
              </p>
              <DataTable caption="Salesforce change set limits and recommended actions" data={limits} />
              <p>
                Two behaviours surprise people even when the deployment succeeds. According to Salesforce Help on special deployment behaviour, an active flow in a change set arrives inactive, so someone has to activate it after deployment. And picklist values in the target org that aren't included in the change set are set to inactive, which can quietly remove options users rely on.
              </p>
            </section>

            <section id="why-deployments-fail">
              <h2>Why Do Change Set Deployments Fail?</h2>
              <p>
                Most failures come from missing dependencies, Apex tests that fail or fall short of 75% coverage, or components the change set can't carry. Validating first shows these errors before release day, while the deployment window is still open.
              </p>
              <DataTable caption="Common Salesforce change set deployment errors, causes and fixes" data={deploymentFailures} />
              <p>
                The <a href="https://help.salesforce.com/s/articleView?id=platform.changesets_inbound_deploy.htm&amp;type=5" rel="nofollow noopener" target="_blank">Salesforce Help page on deploying a change set</a> states that at least 75% of your code must be covered by unit tests before it can be deployed to production. Salesforce Help also notes that when you deploy Apex classes or triggers to production, all local tests run by default, while a sandbox target doesn't run tests automatically. A change that passes in a sandbox can still fail in production, which is one more reason to validate first.
              </p>
            </section>

            <section id="vs-other-tools">
              <h2>Change Sets vs Other Deployment Tools</h2>
              <p>
                Change sets suit small, occasional releases between a sandbox and production, managed by admins through clicks. Teams that release often, need deletions, version history or deployments between unrelated orgs usually move to Lifecycle Center (the new name for DevOps Center) or Metadata API based tools with source control.
              </p>
              <DataTable caption="Comparison of Salesforce change sets and other deployment tools" data={toolComparison} />
              <p>
                Change sets are not wrong. For a team that releases a few admin changes a month, they are often enough. The trouble starts when several people change the same org, releases get bigger and nobody can say what changed last Tuesday. At that point a release process matters more than the tool. Our guide to <Link href="/blogs/salesforce-release-management">Salesforce release management</Link> sets out a simple routine for planning, testing and deploying changes.
              </p>
            </section>

            <section id="checklist">
              <h2>Change Set Deployment Checklist</h2>
              <p>Run through this list before every production deployment. It covers the steps that change sets don't handle for you.</p>
              <ul className="hsc-plainList">
                <li>The change was built and tested in a sandbox linked to the same production org</li>
                <li>All dependent components are in the change set or already exist in production</li>
                <li>Apex tests pass and cover at least 75% of the code being deployed</li>
                <li>Profile or permission set access for new fields and objects is planned</li>
                <li>The change set was validated in production at a quiet time</li>
                <li>Deletions and renames are listed as manual steps with an owner</li>
                <li>Flows to activate and picklist values to check are listed</li>
                <li>Users know when the change goes live and who to tell if something breaks</li>
              </ul>
            </section>

            <section id="why-saasverse">
              <h2>Why Saasverse for Salesforce Deployments?</h2>
              <ul className="hsc-plainList">
                <li>Salesforce Partner with Navigator Expert status</li>
                <li>50+ certified people across admin, developer, consultant and architect roles</li>
                <li>120+ projects for 41 clients in 19 countries</li>
                <li>ISO 27001 and Cyber Essentials Plus certified</li>
                <li>Offices in Jaipur and Boston, rated 5.0 on Clutch</li>
              </ul>
              <p>
                If your team builds changes but struggles to ship them safely, our <Link href="/salesforce-custom-development-services">Salesforce custom development services</Link> cover the code, the tests and the deployment.
              </p>
            </section>

            <section id="conclusion">
              <h2>Conclusion: Use Change Sets Well, and Know When to Move On</h2>
              <p>
                Salesforce change sets are the quickest way to move setup changes from a sandbox to production, as long as you work within their limits: metadata only, related orgs only, no deletions, 10,000 files, no rollback. Add dependencies, validate before release day, keep the manual steps on a checklist, and activate flows after deployment. When releases grow, move to source control and a proper release process. To review how your team deploys today, <Link href="/contact-us">talk to Saasverse about your Salesforce deployments</Link>. We reply within 24 hours.
              </p>
              <div className="hsc-cta">
                <p><strong>Need help with Salesforce deployments?</strong> Work with a team that can plan, test and deploy your changes safely.</p>
                <Link href="/contact-us" className="hsc-button">Book a Free Consultation</Link>
              </div>
            </section>

            <section id="faq">
              <h2>Frequently Asked Questions</h2>
              <Items items={faqs} />
            </section>

            <section id="author">
             
              <h3>Poorvi Tailang</h3>
              <p><strong>Salesforce Developer, Saasverse</strong></p>
              <p>Poorvi is a Salesforce Developer who builds CRM solutions, enterprise integrations and custom applications. She works with newer Salesforce technology such as Agentforce and Einstein AI, and writes about platform updates and development practice.</p>
            </section>
          </article>
        </div>
      </div>

      <BlogSlider />
      <CTASection />
    </div>
  );
}
