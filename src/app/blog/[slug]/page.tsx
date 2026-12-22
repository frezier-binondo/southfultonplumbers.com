import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, ChevronRight, Clock, ShieldAlert } from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";
import { BodyLink } from "@/components/BodyLink";
import { CallReadyCard } from "@/components/CallReadyCard";
import { ContextualLinksSection } from "@/components/ContextualLinksSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FadeUp } from "@/components/MotionPrimitives";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blog";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.publishedDate,
    author: {
      "@type": "Organization",
      name: SITE.brand,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.brand,
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* HERO */}
      <section className="bg-[#0B1F33] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-sky-200/80 mb-5"
          >
            <Link href="/" className="hover:text-white underline underline-offset-4">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/blog" className="hover:text-white underline underline-offset-4">
              Blog
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-orange-300 font-semibold">{post.category}</span>
          </nav>

          <FadeUp className="space-y-4">
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-sky-200">
              <span className="rounded-full bg-orange-500/20 border border-orange-400/35 px-3 py-1 text-orange-200">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {post.publishedDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold leading-tight">
              {post.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
              {post.excerpt}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ARTICLE BODY + SIDEBAR */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <article className="lg:col-span-8 space-y-8">
            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-md">
              <img
                src={post.heroImage}
                alt={post.heroAlt}
                className="h-72 sm:h-96 w-full object-cover"
              />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-9 shadow-sm space-y-6">
              {post.introParagraphs.map((p) => (
                <p key={p.slice(0, 40)} className="text-base sm:text-[17px] leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}

              {post.sections.map((sec) => (
                <section key={sec.heading} className="space-y-4 pt-3">
                  <h2 className="font-heading text-2xl font-extrabold text-[#0B1F33]">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p) => (
                    <p key={p.slice(0, 40)} className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="space-y-2.5 rounded-2xl bg-[#F7F9FB] border border-slate-200/80 p-5 text-[15px] text-slate-700">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3">
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#D9531E]" />
                          <span className="leading-relaxed">{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div className="rounded-2xl border border-orange-200 bg-[#FFF9F5] p-6 space-y-3">
                <h2 className="font-heading text-xl font-extrabold text-[#0B1F33] flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5 text-[#D9531E]" />
                  <span>When Professional Plumbing Assessment Is Needed</span>
                </h2>
                <p className="text-[15px] leading-relaxed text-slate-700">
                  {post.whenProNeeded}
                </p>
                <div className="pt-2">
                  <CallNowButton label="Call Now — South Fulton Dispatch" size="md" />
                </div>
              </div>
            </div>

            {/* 5 Internal Links + 1 External Link */}
            <ContextualLinksSection
              heading="Related South Fulton Plumbing Services & Official Guidance"
              internalLinks={post.internalLinks}
              externalLink={post.externalLink}
            />

            {/* Article FAQs */}
            <div className="space-y-4">
              <h2 className="font-heading text-2xl font-extrabold text-[#0B1F33]">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={post.faqs} />
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <CallReadyCard
              title="What to Have Ready If You Call"
              items={post.callerReadyList}
            />

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <h3 className="font-heading text-lg font-extrabold text-[#0B1F33]">
                More Plumbing Guides
              </h3>
              <ul className="space-y-3 text-sm">
                {BLOG_POSTS.filter((p) => p.slug !== post.slug).map((other) => (
                  <li key={other.slug} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                    <BodyLink href={`/blog/${other.slug}`} className="text-sm leading-snug">
                      {other.title}
                    </BodyLink>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
