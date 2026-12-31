import Link from 'next/link';

import PageBanner from '../components/PageBanner';
import CTASection from '../components/Home/CTASection';
import Image from 'next/image';
import BlogSlider from '../components/BlogSlider';
import { Metadata } from 'next';

const blogs = [
   
    {
    id: 1,
    slug: 'salesforce-sandbox',
    title: 'Salesforce Sandbox: Types, Limits and How to Use Them',
    excerpt:
      'What a Salesforce sandbox is, the 4 sandbox types and their limits, which editions include them, how refresh works and how to keep test data safe.',
    image: '/images/blogs/salesforce-sandbox-types-guide.webp',
  },
    {
    id: 2,
    slug: 'hubspot-vs-salesforce',
    title: 'HubSpot vs Salesforce : Which CRM Fits Your Business?',
    excerpt:
      'HubSpot suits teams that want one easy system for marketing and sales with little admin work.',
    image: '/images/blogs/hubspot-vs-salesforce-crm-comparison.jpg',
  },
    {
    id: 3,
    slug: 'salesforce-case-management-blog',
    title: 'Salesforce Case Management: How It Works and How to Set It Up',
    excerpt:
      'Salesforce case management is how Service Cloud records every customer question or problem as a case. ',
    image: '/images/blogs/salesforce-case-management-guide.jpg',
  },
    {
    id: 4,
    slug: 'salesforce-integration-blog',
    title: 'Salesforce Integration in 2026: Types, Tools, Patterns and Cost',
    excerpt:
      'Salesforce integration means connecting Salesforce to your other systems, such as your ERP, website, marketing tools or data warehouse, so data moves between them automatically. ',
    image: '/images/blogs/salesforce-integration-guide-2026.webp',
  },
  {
    id: 5,
    slug: 'hire-salesforce-consultant-blog',
    title: 'How to Hire a Salesforce Consultant in India: Cost, Models and What to Check',
    excerpt:
      'Hiring a Salesforce consultant in India usually costs far less than hiring in the US, but how much you save depends on how you hire.',
    image: '/images/blogs/how-to-hire-salesforce-consultant-india-cost.webp',
  },
 

    {
    id: 6,
    slug: 'salesforce-consulting-blog',
    title: 'What Is Salesforce Consulting? A Complete Guide (2026)',
    excerpt:'Salesforce consulting is the professional service of helping businesses plan, implement, customize, integrate, and optimize Salesforce so it actually solves their sales, service, and marketing problems.',
    image: '/images/blogs/Feature.png',
  },
  {
    id: 7,
    slug: 'salesforce-implementation-blog',
    title:
      'Salesforce Implementation: Proven Strategies, Key Steps & Best Practices',
    excerpt:
      'Salesforce implementation is capable of leading to an average revenue growth of 37% and productivity gain of 44%.',
    image: '/images/blogs/4.jpg',
  },
  {
    id: 8,
    slug: 'salesforce-sales-cloud-blog',
    title: 'Explore Salesforce Sales Cloud: Features, Benefits & Use Cases',
    excerpt:
      'Salesforce Sales Cloud presents a set of tools specifically designed for sales teams to effectively manage leads, monitor customer interactions, and close sales more swiftly.',
    image: '/images/blogs/5.jpg',
  },
  {
    id: 9,
    slug: 'wordpress-blog',
    title: 'How to Build a Scalable WordPress Site for Your Business',
    excerpt:
      'Scalable Wordpress Site handles more visitors, can handle different types of content, and also new features and updates.',
    image: '/images/blogs/2.jpg',
  },
  {
    id: 10,
    slug: 'magento-blog',
    title: 'How Expert Magento Developers Can Transform Your Online Store ',
    excerpt:
      'Our Magento developers offer a wide range of customization options because Magento development stands out from other e-commerce platforms owing to its many customization options.',
    image: '/images/blogs/3.jpg',
  },
  {
    id: 11,
    slug: 'salesforce-crm-blog',
    title: 'Top Benefits of Using Salesforce CRM for Your Business',
    excerpt:
      'Let us discuss this subject and all the benefits of using Salesforce CRM for your business.',
    image: '/images/blogs/1.jpg',
  },
   {
    id: 12,
    slug: 'salesforce-duplicate-management',
    title: 'Salesforce Duplicate Management: How to Find, Merge and Prevent Duplicates',
    excerpt:
      'Salesforce duplicate management is the built-in feature set that finds and handles duplicate records. ',
    image: '/images/blogs/salesforce-duplicate-management.jpg',
  },
    {
    id: 13,
    slug: 'salesforce-data-loader',
    title: 'Salesforce Data Loader: What It Is and How to Use It Safely',
    excerpt:
      'Salesforce Data Loader is a free desktop app from Salesforce for bulk importing, updating, deleting and exporting records using CSV files. ',
    image: '/images/blogs/salesforce-data-loader.webp',
  },
    {
    id: 14,
    slug: 'salesforce-release-management',
    title: 'Salesforce Release Management: A Simple Process for Safe Deployments',
    excerpt:
      'Salesforce release management is the way you move changes from a sandbox to production in planned, tested batches instead of one edit at a time. ',
    image: '/images/blogs/salesforce-release-management-process.webp',
  },
    {
    id: 15,
    slug: 'salesforce-storage-limits',
    title: 'Salesforce Storage Limits: How Data and File Storage Work',
    excerpt:
      'Salesforce storage limits come in two parts. Data storage holds your records and starts at 10 GB per org in most paid editions, plus a per-user amount.',
    image: '/images/blogs/salesforce-storage-limits.webp',
  },
    {
    id: 16,
    slug: 'salesforce-permission-sets',
    title: 'Salesforce Permission Sets: What They Are, How They Differ From Profiles and How to Use Them Well',
    excerpt:
      'A Salesforce permission set is a bundle of permissions you give to a user on top of their profile. Each user has exactly one profile but can hold many permission sets. ',
    image: '/images/blogs/salesforce-permission-sets_1.webp',
  },
    {
    id: 17,
    slug: 'salesforce-field-history-tracking',
    title: 'Salesforce Field History Tracking: How to Set It Up, Its Limits and When You Need Field Audit Trail',
    excerpt:
      'Salesforce field history tracking records who changed a field, when, and the old and new values. You can track up to 20 standard and custom fields per object, and tracking starts only from the moment you switch it on.',
    image: '/images/blogs/salesforce-field-history-tracking.webp',
  },
    {
    id: 18,
    slug: 'salesforce-validation-rules',
    title: 'Salesforce Validation Rules: What They Are, How to Write Them and 8 Examples You Can Use',
    excerpt:
      'Salesforce validation rules check the data on a record before it is saved. Each rule has a formula and an error message. If the formula returns TRUE, Salesforce blocks the save and shows the message, so the user fixes the data first.',
    image: '/images/blogs/Blog_Salesforce_Validation_Rules.png',
  },
    {
    id: 19,
    slug: 'salesforce-backup-and-restore',
    title: 'Salesforce Backup and Restore: Options and Recovery Plan',
    excerpt:
      'Salesforce backup and restore means keeping a separate copy of your org is data and metadata, and having a tested way to put it back after a bad import, a faulty automation or an accidental delete.',
    image: '/images/blogs/Blog_Salesforce_Backup_and_Restore.png',
  },
    {
    id: 20,
    slug: 'salesforce-org-merge',
    title: 'Salesforce Org Merge: When to Combine Two Orgs and How to Plan the Move',
    excerpt:
      'A Salesforce org merge means moving the configuration, data, users and integrations of one Salesforce org into another, so the business runs on a single org. ',
    image: '/images/blogs/Blog_Salesforce_Org_Merge.png',
  },
    {
    id: 21,
    slug: 'salesforce-change-sets',
    title: 'Salesforce Change Sets: What They Are, How to Deploy Them and Where They Fall Short',
    excerpt:
      'Salesforce change sets move configuration changes from one Salesforce org to another, usually from a sandbox to production. ',
    image: '/images/blogs/Blog_Salesforce_Change_Sets.png',
  },
    {
    id: 22,
    slug: 'salesforce-flow',
    title: 'Salesforce Flow: What It Is, the Main Flow Types and How to Build Your First One',
    excerpt:
      'Salesforce Flow is the tool Salesforce gives admins to automate work without writing code.',
    image: '/images/blogs/Blog_Salesforce_Flow.png',
  },
    {
    id: 23,
    slug: 'salesforce-reports-and-dashboards',
    title: 'Salesforce Reports and Dashboards: How They Work, How to Build Them and Why the Numbers Dont Match',
    excerpt:
      'A Salesforce report is a list of records that meet the criteria you set, such as open opportunities closing this quarter.',
    image: '/images/blogs/Blog_Salesforce_Reports_and_Dashboards.png',
  },
    {
    id: 24,
    slug: 'lightning-web-components',
    title: 'What Are Lightning Web Components (LWC)? How They Work, When to Use Them and How to Build One',
    excerpt:
      'Lightning Web Components (LWC) is Salesforce way of building custom screens and page components with standard HTML, JavaScript and CSS.',
    image: '/images/blogs/Blog_Lightning_Web_Components.png',
  },
    {
    id: 25,
    slug: 'salesforce-cpq',
    title: 'What Is Salesforce CPQ? How It Works, Key Features and What End of Sale Means for You',
    excerpt:
      'Salesforce CPQ (configure, price, quote) is a Salesforce add-on that helps sales reps build accurate quotes: pick the right products and options, apply the right prices and discounts, and send a quote document for approval and signature.',
    image: '/images/blogs/Blog_Salesforce_CPQ.png',
  },
    {
    id: 26,
    slug: 'what-is-agentforce',
    title: 'What Is Agentforce? How Salesforce AI Agents Work, What They Can Do and How to Start',
    excerpt:
      'Agentforce is Salesforce platform for AI agents. An Agentforce agent reads a request, works out the steps, and then answers or takes action, such as updating a record or booking an appointment, using your Salesforce data and inside rules you set. ',
    image: '/images/blogs/Blog_What_Is_Agentforce.png',
  },
    {
    id: 27,
    slug: 'salesforce-record-types',
    title: 'Salesforce Record Types: What They Are, When to Use Them and How to Set Them Up',
    excerpt:
      'Salesforce record types let one object work in different ways for different kind of records. Each record type can have its own page layout, its own picklist values and, for leads, opportunities, cases and solutions, its own business process.',
    image: '/images/blogs/Blog_Salesforce_Record_Types.png',
  },
    {
    id: 28,
    slug: 'salesforce-soql',
    title: 'Salesforce SOQL: What It Is, How to Write Queries and the Limits to Plan For',
    excerpt:
      'Salesforce SOQL (Salesforce Object Query Language) is the language you use to read records from your Salesforce org.',
    image: '/images/blogs/Blog_Salesforce_SOQL.png',
  },
  //   {
  //   id: 29,
  //   slug: 'what-is-salesforce-data-360',
  //   title: 'What Is Salesforce Data 360 (Formerly Data Cloud)? How It Works and When You Need It',
  //   excerpt:
  //     'Salesforce Data 360, formerly called Data Cloud, is the Salesforce product that brings customer data from many systems into one place. ',
  //   image: '/images/blogs/Blog_What_Is_Salesforce_Data_360.png',
  // },
    {
    id: 29,
    slug: 'salesforce-objects',
    title: 'Salesforce Objects: Standard vs Custom Objects, Fields and Relationships Explained',
    excerpt:
      'Salesforce objects are the tables that hold your data. Each object, such as Account or Opportunity, has fields (the columns) and records (the rows). ',
    image: '/images/blogs/Blog_Salesforce_Objects.png',
  },
    {
    id: 30,
    slug: 'salesforce-formula-fields',
    title: 'Salesforce Formula Fields: What They Are, How to Build Them and 8 Examples You Can Use',
    excerpt:
      'A Salesforce formula field is a custom field that calculates its own value from other fields, functions and values every time a record is viewed.',
    image: '/images/blogs/Blog_Salesforce_Formula_Fields.png',
  },
    {
    id: 31,
    slug: 'salesforce-page-layouts',
    title: 'Salesforce Page Layouts: What They Control, How to Edit Them and How to Assign Them',
    excerpt:
      'A Salesforce page layout decides what users see on a record detail area: which fields appear and in what order, which fields are required or read-only, which buttons and quick actions show, and which related lists sit below.',
    image: '/images/blogs/Blog_Salesforce_Page_Layouts.png',
  },
    {
    id: 32,
    slug: 'what-is-salesforce-data-360-blog',
    title: 'What Is Salesforce Data 360 (Formerly Data Cloud)? How It Works and When You Need It',
    excerpt:
      'Salesforce Data 360, formerly called Data Cloud, is the Salesforce product that brings customer data from many systems into one place.',
    image: '/images/blogs/Blog_What_Is_Salesforce_Data_360.png',
  },
    {
    id: 33,
    slug: 'salesforce-approval-process',
    title: 'Salesforce Approval Process: How It Works, How to Set It Up and When to Use Flow Approvals',
    excerpt:
      'A Salesforce approval process is a set of rules that sends a record, such as a discount, an expense or a contract, to the right people for sign-off.',
    image: '/images/blogs/Blog_Salesforce_Approval_Process.png',
  },

  
 

  
];


export const metadata: Metadata = {
  title: "Salesforce and Business Tech Blog | Saasverse",
  description:
    "Explore Saasverse's blog for Salesforce CRM, implementation tips and business tech insights. Read more.",

    alternates: { canonical: 'https://www.saasverse.in/blogs' },
  };
export default function BlogPage() {
  return (
    <div>
      <PageBanner
        image="/images/banner/blog-banner.jpg"
        title="Blogs"
        description="Explore expert insights, practical strategies, and actionable tips to drive business growth and innovation"
      />

      <div className="py-16">
        <h2 className="mb-10 text-center text-4xl font-bold">Latest Blogs</h2>

        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-2 lg:grid-cols-3">
         {[...blogs].reverse().map((blog) => (
            <div
              key={blog.id}
              className="flex h-full flex-col overflow-hidden rounded-xl bg-white shadow"
            >
              <div className="relative h-60 w-full bg-gray-100">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-3 min-h-[64px] text-xl font-semibold">
                  {blog.title}
                </h3>

                <p className="flex-1 min-h-[120px] text-gray-600">
                  {blog.excerpt}
                </p>

                <Link
                  href={`/blogs/${blog.slug}`}
                  className="mt-4 block w-full rounded bg-[#003e95] px-4 py-3 text-center text-white transition hover:bg-black"
                >
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BlogSlider/>

      <CTASection />
    </div>
  );
}
