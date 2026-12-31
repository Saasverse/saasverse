import type { Metadata } from "next";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import PageBanner from "@/app/components/PageBanner";
import CTASection from "@/app/components/Home/CTASection";
import BlogSlider from "@/app/components/BlogSlider";

const display = Bricolage_Grotesque({ variable: "--font-display", display: "swap", subsets: ["latin"] });
const text = Newsreader({ variable: "--font-text", display: "swap", subsets: ["latin"] });

const URL_PATH = "https://www.saasverse.in/blogs/salesforce-approval-process";
const TITLE = "Salesforce Approval Process: Setup, Steps and Examples";
const DESCRIPTION = "What is a Salesforce approval process? See how approvals work, how to set one up step by step, who can edit locked records and when to use Flow approvals.";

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

/* Approval article stat cards */
.hsc-stats > div { background: var(--paper); padding: 1.25rem; display:flex; flex-direction:column; gap:.25rem; }
.hsc-stats > div strong { font-size:1.8rem; line-height:1.2; color:var(--brand); }
.hsc-stats > div span { line-height:1.4; color:var(--muted); font-size:.95rem; }
.hsc-article pre { overflow-x:auto; padding:1rem; background:#111827; color:#f9fafb; border-radius:.5rem; margin:1rem 0 1.5rem; }
.hsc-article code { overflow-wrap:anywhere; }
`

const ARTICLE_HTML = "<p class=\"hsc-kicker\">\nSalesforce Automation\n</p>\n<h2 id=\"salesforce-approval-process-how-it-works-how-to-set-it-up-and-when-to-use-flow-approvals\">Salesforce\nApproval Process: How It Works, How to Set It Up and When to Use Flow\nApprovals</h2>\n<p class=\"hsc-byline\">\n<p>A Salesforce approval process is a set of rules that sends a record,\nsuch as a discount, an expense or a contract, to the right people for\nsign-off. It defines which records qualify, who approves them at each\nstep, and what happens on submit, approval, rejection or recall. While a\nrequest is pending, the record is locked.</p>\n<p>Most teams build their first approval in a hurry. A manager wants to\nsee every deal with a discount above 20 percent, so someone adds a rule,\nand six months later nobody knows why one request went to the CFO and\nanother went to nobody. This guide explains how the Salesforce approval\nprocess works, how to set one up, how record locking behaves, and when\nFlow approval processes are the better choice.</p>\n\n<div class=\"hsc-takeaways\">\n<p>\n<strong>Key takeaways (checked 31 Dec 2026):</strong>\n</p>\n<ul>\n<li>\n\"An approval process automates how Salesforce records are approved in\nyour org\" (Trailhead).\n</li>\n<li>\nThe default initial submission action locks the record, so only\napprovers and admins can change it while it's pending (Trailhead).\n</li>\n<li>\nEach approval process supports up to 30 steps, and each step supports up\nto 25 approvers (Metadata API Developer Guide, Winter '27).\n</li>\n<li>\nAfter an approval process is activated, you can't add, delete or reorder\nits steps, even if you deactivate it later (Metadata API Developer\nGuide).\n</li>\n</ul>\n</div>\n<div class=\"hsc-stats\">\n<div class=\"stat\">\n<strong>30</strong><span>steps per approval process (Metadata API\nDeveloper Guide)</span>\n</div>\n<div class=\"stat\">\n<strong>25</strong><span>approvers per step (Metadata API Developer\nGuide)</span>\n</div>\n<div class=\"stat\">\n<strong>5</strong><span>approver types: user, queue, manager field,\nrelated user field, chosen by submitter (Metadata API Developer\nGuide)</span>\n</div>\n</div>\n<p class=\"hsc-kicker\">\nThe Basics\n</p>\n<h2 id=\"what-is\">What Is an Approval Process in Salesforce?</h2>\n<p>An approval process is an automated set of rules that decides which\nrecords need sign-off, who gives it, in what order, and what Salesforce\ndoes after each decision. It replaces approvals by email thread or chat\nmessage with a tracked request on the record.</p>\n<p>Trailhead's\n<a href=\"https://trailhead.salesforce.com/content/learn/modules/business_process_automation/approvals\" rel=\"nofollow noopener\" target=\"_blank\">approvals\nunit</a> puts it in one line: \"An approval process automates how\nSalesforce records are approved in your org.\" Each process lists the\nsteps \"necessary for a record to be approved and who approves it at each\nstep,\" and the actions to take as the request moves along.</p>\n<p>Common examples:</p>\n<ul>\n<li><strong>Opportunity discounts</strong> above a set percentage go to\nthe sales manager, then to finance.</li>\n<li><strong>Expense or travel requests</strong> go to the submitter's\nmanager.</li>\n<li><strong>Contracts or quotes</strong> with non-standard terms go to\nlegal.</li>\n<li><strong>Time-off requests</strong> on a custom object go to a team\nlead.</li>\n</ul>\n<p>Each request leaves a history on the record: who submitted it, who\napproved or rejected it, when and with what comment. That history is\noften the real reason finance or audit teams ask for approvals in\nSalesforce rather than in email.</p>\n<p class=\"hsc-kicker\">\nHow It Works\n</p>\n<h2 id=\"parts\">What Are the Parts of a Salesforce Approval Process?</h2>\n<p>Every approval process has entry criteria, a list of who can submit,\none or more approval steps with assigned approvers, and actions that run\non submission, approval, rejection and recall. Getting these right on\npaper first saves most of the rework.</p>\n<div class=\"hsc-tableWrap\">\n<table>\n<colgroup>\n<col style=\"width: 33%\"/>\n<col style=\"width: 33%\"/>\n<col style=\"width: 33%\"/>\n</colgroup>\n<thead>\n<tr class=\"header\">\n<th>Part</th>\n<th>What it decides</th>\n<th>Example</th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>Entry criteria</td>\n<td>Which records can enter the process</td>\n<td>Opportunity discount greater than 20%</td>\n</tr>\n<tr class=\"even\">\n<td>Initial submitters</td>\n<td>Who can submit the record</td>\n<td>Record owner, a role or a public group</td>\n</tr>\n<tr class=\"odd\">\n<td>Approval steps</td>\n<td>The order of sign-off (up to 30 steps)</td>\n<td>Step 1 sales manager, step 2 finance</td>\n</tr>\n<tr class=\"even\">\n<td>Approvers</td>\n<td>Who approves each step (up to 25 per step)</td>\n<td>Manager field, a named user or a queue</td>\n</tr>\n<tr class=\"odd\">\n<td>Initial submission actions</td>\n<td>What happens on submit</td>\n<td>Lock the record, set Status to \"Pending\"</td>\n</tr>\n<tr class=\"even\">\n<td>Final approval actions</td>\n<td>What happens after the last approval</td>\n<td>Set Status to \"Approved\", unlock, email the owner</td>\n</tr>\n<tr class=\"odd\">\n<td>Final rejection actions</td>\n<td>What happens after a rejection</td>\n<td>Set Status to \"Rejected\", unlock</td>\n</tr>\n<tr class=\"even\">\n<td>Recall actions</td>\n<td>What happens if the submitter withdraws</td>\n<td>Set Status back to \"Draft\"</td>\n</tr>\n</tbody>\n</table>\n</div>\n<p>The\n<a href=\"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_approvalprocess.htm\" rel=\"nofollow noopener\" target=\"_blank\">ApprovalProcess\nmetadata reference</a> lists the approver types you can use: a specific\nuser, a queue, a user hierarchy field such as Manager, a related user\nfield such as Last Modified By, or an approver the submitter picks by\nhand. When a step has several approvers, you choose whether it needs\nevery approver (unanimous, the default) or the first response.</p>\n<p>Each part can trigger actions. Trailhead lists them for submission as\n\"sending an email alert, updating a field on a record, creating a task,\nsending an outbound message, and running a flow.\" In practice, most\nteams use a field update for a Status picklist plus an email alert, so\nreports and list views can show where every request stands.</p>\n<p>If you want to stop bad requests before they reach an approver, pair\nthe process with <a href=\"https://www.saasverse.in/blogs/salesforce-validation-rules\">Salesforce\nvalidation rules</a>, for example to require a discount reason before\nanyone can submit.</p>\n<p class=\"hsc-kicker\">\nRecord Locking\n</p>\n<h2 id=\"locking\">What Happens to the Record While It's Waiting for\nApproval?</h2>\n<p>The record is locked on submit. Trailhead says the default initial\nsubmission action makes sure \"other users (except for approvers and\nadmins) can't change the record while it's pending approval.\" After\nfinal approval or rejection, the record unlocks by default.</p>\n<p>You control two things here. First, who can edit a locked record:\nadmins only, or admins plus the current approver. The metadata guide\nadds that the approver must already have edit access to the record\nthrough their permissions and sharing. Second, whether the record stays\nlocked after the outcome. Both \"keep locked after approval\" and \"keep\nlocked after rejection\" default to false, so turn them on if an approved\ncontract or price should never change without a new request.</p>\n<p>Recall works the same way. If recall is turned off, the metadata\nguide notes that \"only administrators can recall approval requests.\"\nMost teams allow the submitter to recall, so a person who spots a typo\ncan pull the request back instead of asking an admin.</p>\n<div class=\"cta-box\">\n<p>\n<strong>Approvals going to the wrong person, or to nobody?</strong> Our\n<a href=\"https://www.saasverse.in/hire-salesforce-admin\">Salesforce\nadmin</a> team maps your approval rules, cleans up old processes and\ntests each path before it reaches your users. We sign an NDA before we\ntouch your org and reply within 24 hours.\n</p>\n</div>\n<p class=\"hsc-kicker\">\nStep by Step\n</p>\n<h2 id=\"setup\">How Do You Create an Approval Process in Salesforce?</h2>\n<p>In Setup, open Approval Processes, choose the object, start a new\nprocess with the Jump Start or Standard wizard, set entry criteria and\napprovers, add steps and actions, then activate it. Plan first, because\nsteps can't be changed after activation.</p>\n<ol type=\"1\">\n<li><strong>Write the rule on one page.</strong> Which records, who\nsubmits, who approves at each step, what happens on yes, no and recall.\nTrailhead's advice is simple: \"Plan out your business process before you\ntry to automate it.\"</li>\n<li><strong>Create the fields you'll need.</strong> A Status picklist\n(Draft, Pending, Approved, Rejected) and any reason fields. Check\nfield-level security.</li>\n<li><strong>Work in a sandbox.</strong> Approvals touch live records and\nsend emails, so build and test away from production.</li>\n<li><strong>Open Approval Processes.</strong> In Setup, enter Approval\nProcesses in the Quick Find box and select the object.</li>\n<li><strong>Pick a wizard.</strong> The Jump Start wizard creates a\none-step process with defaults. The Standard Setup wizard lets you set\nevery option. Use Standard for anything with more than one\napprover.</li>\n<li><strong>Set entry criteria and submitters.</strong> Use specific\ncriteria so only the right records qualify, and limit who can\nsubmit.</li>\n<li><strong>Set record editing and recall.</strong> Choose who can edit\nlocked records and whether submitters can recall.</li>\n<li><strong>Add approval steps.</strong> For each step, choose the\napprovers, whether delegates may respond, and what happens if the record\ndoesn't meet that step's criteria.</li>\n<li><strong>Add actions.</strong> Field updates and email alerts for\nsubmission, final approval, final rejection and recall.</li>\n<li><strong>Activate and test.</strong> Submit sample records as\ndifferent users, approve and reject them, and check the Status field and\nemails.</li>\n</ol>\n<p>Delegates help when approvers travel. The metadata guide describes a\ndelegate as \"a user appointed by an assigned approver as an alternate\nfor approval requests,\" and you turn delegation on per step.</p>\n<p class=\"hsc-kicker\">\nComparison\n</p>\n<h2 id=\"flow\">Classic Approval Process vs Flow Approval Process: Which\nShould You Use?</h2>\n<p>Use a classic approval process for simple, linear sign-off on one\nrecord. Look at Flow approval processes, built in Flow Builder, when\napprovals need more logic, other automation in the same place, or\nobjects classic approvals don't support.</p>\n<p>Salesforce Help now presents Flow approval processes as a modern\nalternative to classic approval processes, and it says classic approvals\ncan't be built on the User object while Flow approvals can. Classic\napprovals are not retired. Many orgs run both, and the right answer\ndepends on how complex the rule is and who will maintain it.</p>\n<div class=\"hsc-tableWrap\">\n<table>\n<colgroup>\n<col style=\"width: 33%\"/>\n<col style=\"width: 33%\"/>\n<col style=\"width: 33%\"/>\n</colgroup>\n<thead>\n<tr class=\"header\">\n<th></th>\n<th>Classic approval process</th>\n<th>Flow approval process</th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>Built in</td>\n<td>Approval Processes setup wizard</td>\n<td>Flow Builder</td>\n</tr>\n<tr class=\"even\">\n<td>Best for</td>\n<td>Linear steps on one record</td>\n<td>Approvals mixed with other logic and automation</td>\n</tr>\n<tr class=\"odd\">\n<td>Change after go-live</td>\n<td>Steps locked once activated</td>\n<td>Edit and activate a new flow version</td>\n</tr>\n<tr class=\"even\">\n<td>User object</td>\n<td>Not supported</td>\n<td>Supported</td>\n</tr>\n<tr class=\"odd\">\n<td>Skills needed</td>\n<td>Admin</td>\n<td>Admin comfortable with Flow</td>\n</tr>\n</tbody>\n</table>\n</div>\n<p>If your team already builds most automation in <a href=\"https://www.saasverse.in/blogs/salesforce-flow\">Salesforce\nFlow</a>, keeping approvals there means one place to check when\nsomething misfires. If you have an old approval process that works and\nrarely changes, there's no rush to rebuild it. Review the migration\nconsiderations in Salesforce Help before you move anything.</p>\n<p class=\"hsc-kicker\">\nDevelopers\n</p>\n<h2 id=\"apex\">Can You Submit and Approve Records With Apex?</h2>\n<p>Yes. Apex can submit a record into an existing approval process and\nact on the pending request. The process itself is still configured in\nSetup.</p>\n<p>Salesforce's\n<a href=\"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_process_example.htm\" rel=\"nofollow noopener\" target=\"_blank\">Apex\napproval example</a> creates an\n<code>Approval.ProcessSubmitRequest</code>, sets the record and\nsubmitter, names the process, and calls <code>Approval.process()</code>.\nThe result's status is \"Pending\". A second request,\n<code>Approval.ProcessWorkitemRequest</code> with the action \"Approve\",\ncompletes it.</p>\n<pre class=\"code apex\"><code>Approval.ProcessSubmitRequest req = new Approval.ProcessSubmitRequest();\nreq.setComments('Submitting discount for approval');\nreq.setObjectId(opp.Id);\nreq.setProcessDefinitionNameOrId('Discount_Approval');\nApproval.ProcessResult result = Approval.process(req);\nSystem.debug(result.getInstanceStatus()); // Pending</code></pre>\n<p>Use this when a record should enter approval automatically, for\nexample after an integration creates it. Keep the rules in the approval\nprocess, not in code, so admins can still read and change them. Code\nlike this needs test classes and review, which our <a href=\"https://www.saasverse.in/salesforce-cpq-implementation\">Salesforce\nCPQ implementation</a> team handles when quote discounts feed into\napprovals.</p>\n<p class=\"hsc-kicker\">\nChecklist\n</p>\n<h2 id=\"checklist\">Salesforce Approval Process Checklist</h2>\n<p>Run through this before you activate a new process, and review active\nprocesses once a year.</p>\n<ul class=\"hsc-checklist\">\n<li>\nThe rule is written down and agreed by the people who approve\n</li>\n<li>\nEntry criteria are specific, so only the right records qualify\n</li>\n<li>\nA Status field shows where every request stands in reports\n</li>\n<li>\nApprovers come from a field or queue, not one named person who may leave\n</li>\n<li>\nDelegates are allowed where approvers travel or take leave\n</li>\n<li>\nLocked record editing and recall settings are chosen on purpose\n</li>\n<li>\nEvery path (approve, reject, recall) was tested in a sandbox\n</li>\n<li>\nOld, inactive approval processes on the object are cleaned up\n</li>\n</ul>\n<p class=\"hsc-kicker\">\nWhy Saasverse\n</p>\n<h2 id=\"why-saasverse\">Why Saasverse for Salesforce Approvals and\nAutomation?</h2>\n<ul>\n<li>Salesforce Partner with Navigator Expert status</li>\n<li>50+ certified people across admin, developer, consultant and\narchitect roles</li>\n<li>120+ projects for 41 clients in 19 countries</li>\n<li>ISO 27001 and Cyber Essentials Plus certified</li>\n<li>Offices in Jaipur and Boston, rated 5.0 on Clutch</li>\n</ul>\n<p>We start by asking the approvers what they actually check, then build\nthe process around that. Before we change anything, we list every active\napproval process, flow and validation rule on the object, so a new rule\ndoesn't clash with an old one.</p>\n<h2 id=\"conclusion\">Conclusion: Plan the Rule First, Then Build It</h2>\n<p>A Salesforce approval process sends the right records to the right\npeople, locks them while they wait, and records every decision. Write\nthe rule down before you open Setup, use fields and queues for\napprovers, set locking and recall on purpose, and test every path in a\nsandbox. Use Flow approval processes when approvals need more logic or\nlive alongside other flows. If your approvals have grown messy, <a href=\"https://www.saasverse.in/contact-us\">talk to Saasverse</a>. We\nreply within 24 hours.</p>";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL_PATH, type: "article", siteName: "Saasverse", images: [{ url: "/images/blogs/salesforce-approval-process.webp", width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/blogs/salesforce-approval-process.webp"] },
};

const toc = [
  { id: "what-is", label: "What is an approval process in Salesforce?" },
  { id: "parts", label: "What are the parts of an approval process?" },
  { id: "locking", label: "What happens to the record during approval?" },
  { id: "setup", label: "How to create an approval process" },
  { id: "flow", label: "Classic approval process vs Flow approvals" },
  { id: "apex", label: "Can you submit approvals with Apex?" },
  { id: "checklist", label: "Approval process checklist" },
  { id: "conclusion", label: "Conclusion" },
  { id: "faq", label: "FAQ" }
];

const faqs = [
  ["What is an approval\nprocess in Salesforce?", "An approval process is an automated set of rules that sends a record\nto one or more people for sign-off. It defines which records qualify,\nwho can submit them, who approves each step, and which actions run on\nsubmission, approval, rejection and recall. The record is locked while\nthe request is pending."],
  ["How many\nsteps can a Salesforce approval process have?", "Each approval process supports up to 30 steps, and each step supports\nup to 25 approvers, according to the Metadata API Developer Guide. Most\nreal processes need two or three steps. If yours needs far more, the\nrule itself probably needs simplifying before you build it in\nSalesforce."],
  ["Who can edit\na record that is locked for approval?", "By default, only admins and the current approvers can change a locked\nrecord. In the process settings you choose between admins only and\nadmins plus the current approver, and the approver also needs edit\naccess through permissions and sharing. The record unlocks after final\napproval or rejection unless you keep it locked."],
  ["Can you\nedit an approval process after activating it?", "Partly. After activation you can't add, delete or reorder steps, or\nchange reject and skip behavior, even if you deactivate the process. You\ncan still change some settings and actions. For bigger changes, clone\nthe process, edit the copy, activate it and deactivate the old one."],
  ["What\nis the difference between an approval process and a flow?", "A classic approval process is a setup wizard for sign-off steps on a\nrecord. A flow is general automation built in Flow Builder. Salesforce\nnow also offers Flow approval processes, built in Flow Builder, which\nsuit approvals that need more logic or sit alongside other\nautomation."],
  ["Can a user recall an\napproval request?", "Yes, if recall is turned on in the approval process. The submitter\ncan then withdraw a pending request, and any recall actions run, such as\nsetting the status back to Draft. If recall is turned off, only\nadministrators can recall approval requests."],
  ["Can approvers\nrespond from email or mobile?", "Yes. Salesforce lets approvers respond to requests by email, and\napprovals work in the Salesforce mobile app. Check the email response\nand mobile settings for your org in Setup before relying on them, and\nmake sure approvers know which keywords to reply with if you enable\nemail responses."],
  ["Do I need Apex to\nbuild an approval process?", "No. Approval processes are built in Setup with a wizard, with no code\nneeded. Apex is only useful when a record should be submitted\nautomatically, for example after an integration creates it. Even then,\nthe approval rules stay in the approval process so admins can maintain\nthem."]
];

export default function Page() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${URL_PATH}#article`, headline: TITLE, description: DESCRIPTION, image: ["https://www.saasverse.in/images/blogs/salesforce-approval-process.webp"], author: { "@type": "Person", name: "Poorvi Tailang", jobTitle: "Salesforce Developer", worksFor: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" } }, publisher: { "@type": "Organization", name: "Saasverse", url: "https://www.saasverse.in" }, datePublished: "2026-12-31", dateModified: "2026-12-31", mainEntityOfPage: URL_PATH, keywords: "Salesforce approval process, approval steps, Flow approvals, Salesforce automation" },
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
<div dangerouslySetInnerHTML={{ __html: ARTICLE_HTML }} />
<div className="hsc-authorBox" id="author"><div><p className="hsc-authorLabel">About the author</p><p className="hsc-authorName"><strong>Poorvi Tailang</strong></p><p className="hsc-authorRole">Salesforce Developer, Saasverse</p><p>Poorvi is a Salesforce Developer who builds CRM solutions, enterprise integrations and custom applications. She writes about Salesforce setup, data modeling, automation and development practice.</p><p><a href="POORVI_LINKEDIN_URL" rel="noopener" target="_blank">Connect on LinkedIn</a></p></div></div>
<section id="faq"><h2>Frequently Asked Questions</h2><div className="hsc-faq">{faqs.map(([question, answer]) => <details key={question}><summary><h3>{question}</h3></summary><p>{answer}</p></details>)}</div></section>
      
      </article>
    </div>
    <BlogSlider />
    <CTASection />
  </div>;
}
