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

const URL_PATH = "https://www.saasverse.in/blogs/salesforce-permission-sets";
const TITLE = "Salesforce Permission Sets: A Practical Guide for Admins";
const DESCRIPTION = "Salesforce permission sets explained: how they differ from profiles, how groups and muting work, and how to move access off profiles in safe steps.";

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
      url: "/images/blogs/salesforce-permission-sets.webp",
      width: 1200,
      height: 630,
      alt: TITLE,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/blogs/salesforce-permission-sets.webp"],
  },
};

const toc = [
  { id: "what-is", label: "What is a permission set in Salesforce?" },
  { id: "profiles-vs-permission-sets", label: "What is the difference between profiles and permission sets?" },
  { id: "groups-and-muting", label: "What are permission set groups and muting permission sets?" },
  { id: "create-and-assign", label: "How do you create and assign a permission set?" },
  { id: "migrate", label: "How do you move access from profiles to permission sets?" },
  { id: "check-access", label: "How do you check what access a user really has?" },
  { id: "why-saasverse", label: "Why Saasverse?" },
  { id: "conclusion", label: "Conclusion" },
  { id: "faq", label: "Frequently asked questions" },
];

const faqs: [string, string][] = [
  ["What is a permission set in Salesforce?", "A permission set in Salesforce is a group of settings that gives users extra access on top of their profile, such as object and field permissions, system permissions and app access. A user can hold many permission sets. They only add access, so they are the easiest way to give one person one extra ability without touching anyone else."],
  ["What is the difference between profiles and permission sets in Salesforce?", "Every user has exactly one profile, which sets baseline items such as login hours, IP ranges, default record types and page layouts. Permission sets are optional and can be stacked to add job-specific access. Salesforce now recommends a minimal profile plus permission sets and groups, because changes then affect only the users assigned."],
  ["Can a permission set remove access in Salesforce?", "No. A standard permission set can only grant access. To take a permission away you remove it from the user's profile and from every permission set they hold. The one exception is a muting permission set inside a permission set group, which switches off selected permissions for that group only."],
  ["What is a permission set group in Salesforce?", "A permission set group bundles several permission sets so you can assign a whole job role in one step. Users in the group get the combined permissions of every set inside it. Groups make role changes simpler: remove one group, add another, and the user's access matches their new job without editing profiles."],
  ["What is a muting permission set?", "A muting permission set lives inside a permission set group and turns off chosen permissions for users who get access through that group. It doesn't change the original permission sets, so other users and groups keep those permissions. Use it when a group is almost right for a role but includes one or two permissions that role shouldn't have."],
  ["Can permission set assignments expire?", "Yes. When you assign a permission set or permission set group to a user, you can set an expiration date on the assignment. After that date the user loses the access automatically. It suits contractors, cover during leave and short projects, and it saves you from remembering to remove access later."],
  ["How do I see all the permissions a user has in Salesforce?", "Open the user in Setup and click View Summary. It lists the user's object, field and system permissions and shows whether each comes from the profile, a permission set or a group. Permission sets and groups have their own summaries too, and Object Manager shows who can access a given object."],
  ["Should we convert our profiles to permission sets now?", "For most orgs, yes, in stages. Salesforce has moved to a permission set led model, and cloned profiles are hard to review and risky to change. Start with one team, build task-based permission sets and groups, run them alongside the old profile, then move users to a minimal profile once their work is confirmed."],
];

function DataTable({ caption, head, rows }: { caption: string; head: string[]; rows: string[][] }) {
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
                : <td key={j}>{cell}</td>)}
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
      headline: "Salesforce Permission Sets: What They Are, How They Differ From Profiles and How to Use Them Well",
      description: DESCRIPTION,
      mainEntityOfPage: { "@type": "WebPage", "@id": URL_PATH },
      image: ["https://www.saasverse.in/images/blogs/salesforce-permission-sets.webp"],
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
      datePublished: "2026-12-03",
      dateModified: "2026-12-03",
      inLanguage: "en-US",
      keywords: "salesforce permission sets, permission set groups, muting permission set, salesforce profiles vs permission sets",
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
        { "@type": "ListItem", position: 3, name: "Salesforce Permission Sets", item: URL_PATH },
      ],
    },
  ];

  return (
    <div className={`hsc-page ${display.variable} ${text.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBanner
        image="/images/banner/banner002.webp"
        title="Salesforce Permission Sets: A Practical Guide for Admins"
        description="Learn how Salesforce permission sets work, how they differ from profiles, and how to manage access with permission set groups and muting."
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
            A Salesforce permission set is a bundle of permissions you give to a user on top of their profile. Each user has exactly one profile but can hold many permission sets. Salesforce now recommends keeping profiles minimal and granting most access through permission sets and permission set groups, because they are easier to add, remove and review.
          </p>
          <p>
            Most access problems in Salesforce don't start with a security incident. They start with a quick request. A sales manager needs to export reports, so someone clones a profile. A contractor needs to edit cases for two weeks, so someone ticks a box and forgets it. Two years later you have 30 profiles that differ by three checkboxes each, and nobody can say who can delete what. This guide explains how Salesforce permission sets work, how they compare with profiles, when to use permission set groups and muting, and how to move access off profiles without locking anyone out.
          </p>

          <div className="hsc-takeaways">
            <h2>Key Takeaways</h2>
            <p className="text-sm text-gray-500">Checked 3 December 2026</p>
            <ul>
              <li>Salesforce Trailhead says users are assigned one profile and can be assigned multiple permission sets.</li>
              <li>Trailhead recommends the Minimum Access - Salesforce profile as a best practice, with users given the least permissions necessary to do their job.</li>
              <li>The Salesforce Admins guide to profiles and permissions (March 2026) says Salesforce has moved to a permission set led model where profiles provide baseline settings.</li>
              <li>A muting permission set switches off selected permissions inside a permission set group without editing the sets themselves (Trailhead).</li>
            </ul>
          </div>

          <ul className="hsc-stats">
            <li><strong>1 profile</strong><span>per user, with as many permission sets as needed (Salesforce Trailhead)</span></li>
            <li><strong>Minimum Access</strong><span>the base profile Trailhead recommends for users</span></li>
            <li><strong>March 2026</strong><span>Salesforce Admins guide describes a permission set led model</span></li>
          </ul>

          <section id="what-is">
            <span className="hsc-kicker">The Basics</span>
            <h2>What Is a Permission Set in Salesforce?</h2>
            <p>A permission set is a named collection of settings that gives users extra access: object permissions, field permissions, user permissions, app and tab access, Apex classes and more. It only adds access. It never takes access away.</p>
            <p>Think of the profile as the floor and permission sets as extra keys. A user with a minimal profile and a "Case Agent" permission set can work cases. Add a "Report Export" permission set and they can export reports too. Remove it and that one ability goes, while everything else stays.</p>
            <p>The Trailhead module on <a href="https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_objects" target="_blank" rel="nofollow noopener">controlling access to objects in Salesforce</a> makes the grant-only rule clear: to take away a permission, you have to remove it from the user's base profile and from any permission sets the user has. That is why a clean access model starts with a small profile.</p>
            <p>Salesforce Help lists several kinds of permission sets, including standard permission sets that come with a feature's permission set license, the custom ones your admins create, integration permission sets and session-based permission sets that only apply during a certain type of session. Most orgs work mainly with custom permission sets.</p>
          </section>

          <section id="profiles-vs-permission-sets">
            <span className="hsc-kicker">Comparison</span>
            <h2>What Is the Difference Between Profiles and Permission Sets?</h2>
            <p>A profile is the one required base every user gets, and it holds settings such as login hours, login IP ranges, default apps and record types, and page layout assignments. Permission sets are optional, can be stacked, and carry the job-specific access.</p>
            <DataTable
              caption="Comparison of profiles, permission sets and permission set groups"
              head={["", "Profile", "Permission set", "Permission set group"]}
              rows={[
                ["How many per user", "Exactly one", "As many as needed", "As many as needed"],
                ["Required?", "Yes", "No", "No"],
                ["Best used for", "Baseline: login hours, IP ranges, default record types, page layouts", "One task or feature, such as Export Reports", "A whole job role, such as Support Agent"],
                ["Can remove access?", "Yes, by unticking it", "No, grant only", "Yes, for permissions inside the group, through a muting permission set"],
                ["Change effect", "Hits everyone on that profile", "Only users assigned to it", "Only users assigned to the group"],
                ["Assignment expiry", "No", "Yes (expiration date on assignment)", "Yes (expiration date on assignment)"],
              ]}
            />
            <p>The <a href="https://admin.salesforce.com/blog/2026/the-salesforce-admins-guide-to-profiles-and-permissions" target="_blank" rel="nofollow noopener">Salesforce Admins guide to profiles and permissions</a> lists what still belongs on a profile: login IP ranges, login hours, default apps and record types, page layout assignments and baseline permissions. Everything else is a good candidate for a permission set.</p>
            <p>The practical difference shows up on the day someone changes roles. With profile-based access you clone or edit a profile and hope it doesn't affect anyone else. With permission sets you remove one set and add another, and only that user changes.</p>
          </section>

          <section id="groups-and-muting">
            <span className="hsc-kicker">Groups and Muting</span>
            <h2>What Are Permission Set Groups and Muting Permission Sets?</h2>
            <p>A permission set group bundles several permission sets so you can assign a whole job role in one step. A muting permission set sits inside a group and switches off chosen permissions for that group only, without changing the original permission sets.</p>
            <p>Here is a typical pattern. You build small permission sets around tasks: "Case Edit", "Knowledge Read", "Report Export", "Macro Run". Then you create a "Support Agent" group with the first three and a "Support Lead" group with all four. Users assigned to a group get the combined permissions of every set in it.</p>
            <p>Muting helps when a group is almost right. Say the "Support Agent" group includes a "Service Base" set that grants Delete on cases, but agents shouldn't delete. You add a muting permission set to the group that mutes case Delete. Agents lose it, while anyone who holds "Service Base" directly or through another group keeps it.</p>
            <p>The <a href="https://trailhead.salesforce.com/content/learn/modules/permission-set-groups/create-a-permission-set-group" target="_blank" rel="nofollow noopener">Trailhead unit on creating a permission set group</a> also points out a licence limit: you can't assign a user to a group if their user license doesn't allow the permissions inside it.</p>
          </section>

          <section id="create-and-assign">
            <span className="hsc-kicker">How To</span>
            <h2>How Do You Create and Assign a Permission Set?</h2>
            <p>In Setup, go to Permission Sets, click New, give it a clear label, choose a license only if the set needs one, save, then add object, field and system permissions. Assign it from the permission set's Manage Assignments button or from the user record.</p>
            <ol className="hsc-plainList">
              <li><strong>Open Setup</strong> and type "Permission Sets" in Quick Find.</li>
              <li><strong>Click New.</strong> Use a label that describes the task, such as "Opportunity Edit, EMEA". Fill in the description with who asked for it and why.</li>
              <li><strong>Pick a license.</strong> Leave it as "None" if the set should work for users on different licenses. Pick a specific license only when the permissions need it.</li>
              <li><strong>Save, then add permissions.</strong> Use Object Settings for object and field access, App Permissions and System Permissions for the rest. Add only what the task needs.</li>
              <li><strong>Assign it.</strong> Click Manage Assignments, then Add Assignment, select the users and, if the access is temporary, set an expiration date.</li>
              <li><strong>Test as the user.</strong> Log in as a test user in a sandbox and try the task, including one thing they should not be able to do.</li>
            </ol>
            <p>Make permission changes in a sandbox first and move them with your normal deployment. Our guide to <Link href="/blogs/salesforce-sandbox">Salesforce sandbox types</Link> explains which sandbox suits this kind of testing.</p>
            <aside className="hsc-callout">
              <p><strong>Not sure who can see what in your org?</strong> Our <Link href="/hire-salesforce-admin">Salesforce admin</Link> team can review profiles and permission sets, map access to job roles and move access off profiles in small, tested steps. We sign an NDA before we look at your org.</p>
            </aside>
          </section>

          <section id="migrate">
            <span className="hsc-kicker">Migration</span>
            <h2>How Do You Move Access From Profiles to Permission Sets?</h2>
            <p>Move in stages: list what each profile grants, group it into task-based permission sets and role-based groups, assign those to users, then strip the profile back to a minimal base. Do one team at a time and test before each step.</p>
            <p>This is the routine we follow:</p>
            <ol className="hsc-plainList">
              <li><strong>Export what each profile grants.</strong> List object, field and system permissions per profile, plus how many active users sit on each.</li>
              <li><strong>Find the real roles.</strong> Thirty profiles usually collapse into eight to twelve job roles. Write them down with a business owner for each.</li>
              <li><strong>Build task-based permission sets.</strong> One set per task or feature, named clearly. Avoid one giant set per profile, or you have just moved the mess.</li>
              <li><strong>Bundle them into permission set groups</strong> per role, and use muting where a role needs slightly less.</li>
              <li><strong>Assign groups alongside the old profile.</strong> Users keep working while you confirm the new access covers their tasks.</li>
              <li><strong>Move users to a minimal profile.</strong> Trailhead recommends Minimum Access - Salesforce as the base. Keep login hours, IP ranges, default record types and page layouts on the profile.</li>
              <li><strong>Delete the empty profiles.</strong> Once no active users remain on a cloned profile, remove it so nobody assigns it again.</li>
            </ol>
            <p>Plan the go-live of each stage like any other release. Our guide to <Link href="/blogs/salesforce-release-management">Salesforce release management</Link> covers a simple process from sandbox to production.</p>
          </section>

          <section id="check-access">
            <span className="hsc-kicker">Reviews</span>
            <h2>How Do You Check What Access a User Really Has?</h2>
            <p>Open the user record in Setup and click View Summary. It shows the object, field and user permissions the user has and where each one comes from, whether the profile, a permission set or a group.</p>
            <p>Trailhead describes the same summary on each permission set and permission set group, and an Object Access view in Object Manager that shows who can reach a given object. Use these before granting anything new: the access a user asks for is often already there through another set.</p>
            <p>Run this checklist every quarter:</p>
            <ol className="hsc-checklist">
              <li>Users with System Administrator or "Modify All Data" listed and each one justified</li>
              <li>Every permission set has a description saying who asked and why</li>
              <li>No permission set assigned to zero users for more than 90 days</li>
              <li>Temporary access has an expiration date on the assignment</li>
              <li>Integration users hold only the access their integration needs</li>
              <li>Leavers and role changes removed from sets and groups</li>
              <li>Profiles hold baseline settings only, with no new custom profiles created</li>
              <li>Changes tested in a sandbox before production</li>
            </ol>
          </section>

          <section id="why-saasverse">
            <span className="hsc-kicker">Why Saasverse</span>
            <h2>Why Saasverse for Salesforce Access Reviews?</h2>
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
            <h2>Conclusion: Keep Profiles Small and Let Permission Sets Do the Work</h2>
            <p>Salesforce permission sets give you a cleaner way to manage access than a pile of cloned profiles. Keep the profile as a minimal base for login and layout settings, build small task-based permission sets, bundle them into permission set groups per role, and use muting where a role needs a little less. Check access with View Summary, set expiration dates on temporary access and review admins every quarter. If you want help with the move, our <Link href="/salesforce-support-and-maintenance-services">Salesforce support and maintenance services</Link> team can handle it step by step alongside your admin. <Link href="/contact-us">Talk to Saasverse about a Salesforce access review</Link>. We reply within 24 hours.</p>
            <div className="hsc-cta">
              <h3 className="text-xl md:text-2xl font-bold mb-3">Need Help Reviewing Salesforce Access?</h3>
              <p className="text-gray-200">Talk to our Salesforce team about reviewing profiles, permission sets and user access.</p>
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
