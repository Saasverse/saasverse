"use client";

import Image from "next/image";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const blogs = [
  {
    id: 1,
    slug: "salesforce-implementation-blog",
    category: "Salesforce",
    title: "Salesforce Implementation: Proven Strategies, Key Steps & Best Practices",
    excerpt:
      "Salesforce implementation is capable of leading to an average revenue growth of 37% and productivity gain of 44%.",
    image: "/images/blogs/4.jpg",
  },
  {
    id: 2,
    slug: "salesforce-sales-cloud-blog",
    category: "Salesforce",
    title: "Explore Salesforce Sales Cloud: Features, Benefits & Use Cases",
    excerpt:
      "Salesforce Sales Cloud helps sales teams manage leads, customer interactions, and close deals faster.",
    image: "/images/blogs/5.jpg",
  },
  {
    id: 3,
    slug: "wordpress-blog",
    category: "WordPress",
    title: "How to Build a Scalable WordPress Site for Your Business",
    excerpt:
      "Learn how to build a scalable WordPress website that grows with your business.",
    image: "/images/blogs/2.jpg",
  },
  {
    id: 4,
    slug: "magento-blog",
    category: "Magento",
    title: "How Expert Magento Developers Can Transform Your Online Store",
    excerpt:
      "Magento offers unmatched flexibility and customization for eCommerce businesses.",
    image: "/images/blogs/3.jpg",
  },
  {
    id: 5,
    slug: "salesforce-consulting-blog",
    category: "salesforce consulting blog",
    title: "What Is Salesforce Consulting? A Complete Guide (2026)",
    excerpt:
      "Salesforce consulting is the professional service of helping businesses plan, implement, customize, integrate, and optimize Salesforce so it actually solves their sales, service, and marketing problems.",
    image: "/images/blogs/Feature.png",
  },
    {
    id: 6,
    slug: 'salesforce-permission-sets',
    title: 'Salesforce Permission Sets: What They Are, How They Differ From Profiles and How to Use Them Well',
    excerpt:
      'A Salesforce permission set is a bundle of permissions you give to a user on top of their profile. Each user has exactly one profile but can hold many permission sets. ',
    image: '/images/blogs/salesforce-permission-sets_1.webp',
  },
    {
    id: 7,
    slug: 'salesforce-field-history-tracking',
    title: 'Salesforce Field History Tracking: How to Set It Up, Its Limits and When You Need Field Audit Trail',
    excerpt:
      'Salesforce field history tracking records who changed a field, when, and the old and new values. You can track up to 20 standard and custom fields per object, and tracking starts only from the moment you switch it on.',
    image: '/images/blogs/salesforce-field-history-tracking.webp',
  },
    {
    id: 8,
    slug: 'salesforce-validation-rules',
    title: 'Salesforce Validation Rules: What They Are, How to Write Them and 8 Examples You Can Use',
    excerpt:
      'Salesforce validation rules check the data on a record before it is saved. Each rule has a formula and an error message. If the formula returns TRUE, Salesforce blocks the save and shows the message, so the user fixes the data first.',
    image: '/images/blogs/Blog_Salesforce_Validation_Rules.png',
  },
    {
    id: 9,
    slug: 'salesforce-backup-and-restore',
    title: 'Salesforce Backup and Restore: Options and Recovery Plan',
    excerpt:
      'Salesforce backup and restore means keeping a separate copy of your org is data and metadata, and having a tested way to put it back after a bad import, a faulty automation or an accidental delete.',
    image: '/images/blogs/Blog_Salesforce_Backup_and_Restore.png',
  },
    {
    id: 10,
    slug: 'salesforce-org-merge',
    title: 'Salesforce Org Merge: When to Combine Two Orgs and How to Plan the Move',
    excerpt:
      'A Salesforce org merge means moving the configuration, data, users and integrations of one Salesforce org into another, so the business runs on a single org. ',
    image: '/images/blogs/Blog_Salesforce_Org_Merge.png',
  },
    {
    id: 11,
    slug: 'salesforce-change-sets',
    title: 'Salesforce Change Sets: What They Are, How to Deploy Them and Where They Fall Short',
    excerpt:
      'Salesforce change sets move configuration changes from one Salesforce org to another, usually from a sandbox to production. ',
    image: '/images/blogs/Blog_Salesforce_Change_Sets.png',
  },
    {
    id: 12,
    slug: 'salesforce-flow',
    title: 'Salesforce Flow: What It Is, the Main Flow Types and How to Build Your First One',
    excerpt:
      'Salesforce Flow is the tool Salesforce gives admins to automate work without writing code.',
    image: '/images/blogs/Blog_Salesforce_Flow.png',
  },
    {
    id: 13,
    slug: 'salesforce-reports-and-dashboards',
    title: 'Salesforce Reports and Dashboards: How They Work, How to Build Them and Why the Numbers Dont Match',
    excerpt:
      'A Salesforce report is a list of records that meet the criteria you set, such as open opportunities closing this quarter.',
    image: '/images/blogs/Blog_Salesforce_Reports_and_Dashboards.png',
  },
    {
    id: 14,
    slug: 'lightning-web-components',
    title: 'What Are Lightning Web Components (LWC)? How They Work, When to Use Them and How to Build One',
    excerpt:
      'Lightning Web Components (LWC) is Salesforce way of building custom screens and page components with standard HTML, JavaScript and CSS.',
    image: '/images/blogs/Blog_Lightning_Web_Components.png',
  },
   {
    id: 15,
    slug: 'salesforce-cpq',
    title: 'What Is Salesforce CPQ? How It Works, Key Features and What End of Sale Means for You',
    excerpt:
      'Salesforce CPQ (configure, price, quote) is a Salesforce add-on that helps sales reps build accurate quotes: pick the right products and options, apply the right prices and discounts, and send a quote document for approval and signature.',
    image: '/images/blogs/Blog_Salesforce_CPQ.png',
  },
    {
    id: 16,
    slug: 'what-is-agentforce',
    title: 'What Is Agentforce? How Salesforce AI Agents Work, What They Can Do and How to Start',
    excerpt:
      'Agentforce is Salesforce platform for AI agents. An Agentforce agent reads a request, works out the steps, and then answers or takes action, such as updating a record or booking an appointment, using your Salesforce data and inside rules you set. ',
    image: '/images/blogs/Blog_What_Is_Agentforce.png',
  },
];

export default function BlogSlider() {
  return (
    <section className="relative overflow-hidden bg-[#f8f7f3] py-14">
      {/* faint corner glow for depth, not decoration for its own sake */}
      <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#003e95]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="mb-14 flex flex-col items-center text-center">
          <span className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#003e95]">
            <span className="h-px w-8 bg-[#003e95]" />
            Insights
            <span className="h-px w-8 bg-[#003e95]" />
          </span>
          <h2 className="tracking-tight md:text-5xl">
            Related Blogs
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-500">
            Perspectives and playbooks from our team, on the platforms that
            power modern commerce.
          </p>
        </div>

        <Swiper
          modules={[Navigation, Autoplay, Pagination]}
          navigation={{
            prevEl: ".blog-prev",
            nextEl: ".blog-next",
          }}
          pagination={{
            el: ".blog-pagination",
            clickable: true,
          }}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          spaceBetween={28}
          loop
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="!pb-4"
        >
      {blogs.map((blog) => (
  <SwiperSlide key={blog.id} className="h-auto">
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-[#003e95]/40 hover:shadow-[0_24px_48px_-16px_rgba(10,31,68,0.25)]">
      <div className="relative h-56 shrink-0 overflow-hidden bg-slate-100">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f44]/70 via-[#0a1f44]/0 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#003e95] shadow-sm backdrop-blur-sm">
          {blog.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-7">
        <h3 className="mb-3 text-lg font-semibold leading-snug text-[#0a1f44] break-words">
          {blog.title}
        </h3>

        <p className="mb-6 h-[72px] text-sm leading-relaxed text-slate-500 line-clamp-3">
          {blog.excerpt}
        </p>

        <div className="mt-auto">
          <Link
            href={`/blogs/${blog.slug}`}
            className="group/link inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#0a1f44] transition-colors duration-300 hover:text-[#003e95]"
          >
            Read More
            <span className="relative flex h-4 w-5 items-center overflow-hidden">
              <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/link:translate-x-1">
                <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
          <span className="mt-1 block h-px w-0 bg-[#003e95] transition-all duration-300 group-hover:w-10" />
        </div>
      </div>
    </article>
  </SwiperSlide>
))}
        </Swiper>

        {/* custom controls */}
        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            aria-label="Previous slide"
            className="blog-prev flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-[#0a1f44] transition-all duration-300 hover:border-[#003e95] hover:bg-[#0a1f44] hover:text-[#003e95] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003e95]"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
              <path
                d="M12.5 15 7 10l5.5-5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="blog-pagination flex items-center gap-2 [&_.swiper-pagination-bullet]:h-[7px] [&_.swiper-pagination-bullet]:w-[7px] [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-slate-300 [&_.swiper-pagination-bullet]:opacity-100 [&_.swiper-pagination-bullet]:transition-all [&_.swiper-pagination-bullet]:duration-300 [&_.swiper-pagination-bullet-active]:w-6 [&_.swiper-pagination-bullet-active]:rounded-full [&_.swiper-pagination-bullet-active]:bg-[#003e95]" />

          <button
            aria-label="Next slide"
            className="blog-next flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-[#0a1f44] transition-all duration-300 hover:border-[#003e95] hover:bg-[#0a1f44] hover:text-[#003e95] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003e95]"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
              <path
                d="M7.5 15 13 10 7.5 5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}