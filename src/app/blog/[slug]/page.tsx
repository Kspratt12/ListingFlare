import Link from "next/link";
import Footer from "@/components/Footer";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllPosts, getRelatedPosts } from "@/lib/blog";
import CopyLinkButton from "@/components/CopyLinkButton";
import TemplateCustomizerMount from "@/components/TemplateCustomizer";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: { absolute: post.title },
    description: post.description,
    keywords: post.keywords,
    ...(post.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      authors: [post.author],
      url: `https://www.listingflare.com/blog/${post.slug}`,
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.coverImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.coverImage],
    },
    alternates: {
      canonical: `https://www.listingflare.com/blog/${post.slug}`,
    },
  };
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

/** Extract H2 headings from HTML content for Table of Contents */
function extractHeadings(html: string): { id: string; text: string }[] {
  const regex = /<h2[^>]*>(.*?)<\/h2>/g;
  const headings: { id: string; text: string }[] = [];
  let match;
  while ((match = regex.exec(html)) !== null) {
    const text = match[1].replace(/<[^>]*>/g, "");
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    headings.push({ id, text });
  }
  return headings;
}

/** Inject id attributes into H2 tags so TOC links work */
function injectHeadingIds(html: string): string {
  return html.replace(/<h2([^>]*)>(.*?)<\/h2>/g, (_match, attrs, inner) => {
    const text = inner.replace(/<[^>]*>/g, "");
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return `<h2${attrs} id="${id}">${inner}</h2>`;
  });
}

/** Transform FAQ h3/p pairs into details/summary accordions */
function transformFaqAccordions(html: string): string {
  return html.replace(
    /<div([^>]*class="faq-section"[^>]*)>([\s\S]*?)<\/div>/,
    (_match, attrs, inner) => {
      // Convert h3 + following content into details/summary pairs
      const transformed = inner.replace(
        /<h3[^>]*>(.*?)<\/h3>([\s\S]*?)(?=<h3|$)/g,
        (_m: string, question: string, answer: string) => {
          const cleanAnswer = answer.trim();
          if (!cleanAnswer) return "";
          return `<details><summary>${question}</summary>${cleanAnswer}</details>`;
        }
      );
      return `<div${attrs}>${transformed}</div>`;
    }
  );
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug, 3);
  const headings = extractHeadings(post.content);
  const contentWithIds = transformFaqAccordions(injectHeadingIds(post.content));

  const articleUrl = `https://www.listingflare.com/blog/${post.slug}`;

  // JSON-LD structured data for BlogPosting (Google rich results)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    articleSection: post.category,
    author: {
      "@type": "Person",
      name: "Kelvin Spratt",
      url: "https://www.listingflare.com/about",
      jobTitle: "Founder & CEO",
      worksFor: {
        "@type": "Organization",
        name: "ListingFlare",
        url: "https://www.listingflare.com",
      },
      sameAs: [
        "https://www.listingflare.com/about",
      ],
    },
    publisher: {
      "@type": "Organization",
      name: "ListingFlare",
      url: "https://www.listingflare.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.listingflare.com/icon.svg",
        width: 512,
        height: 512,
      },
    },
    image: {
      "@type": "ImageObject",
      // Google needs an absolute image URL; local heroes are root-relative.
      url: post.coverImage.startsWith("/")
        ? `https://www.listingflare.com${post.coverImage}`
        : post.coverImage,
      width: 1200,
      height: 630,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    isPartOf: {
      "@type": "Blog",
      name: "The ListingFlare Blog",
      url: "https://www.listingflare.com/blog",
    },
    wordCount: post.content.split(/\s+/).length,
    keywords: post.keywords.join(", "),
    inLanguage: "en-US",
  };

  // Extract FAQ items for FAQPage schema (Google FAQ rich snippets)
  // Matches <h3>Question</h3> followed by any content until the next <h3> or end of section
  const faqRegex =
    /<div[^>]*class="faq-section"[^>]*>([\s\S]*?)<\/div>/;
  const faqMatch = post.content.match(faqRegex);
  let faqJsonLd = null;

  if (faqMatch) {
    const faqHtml = faqMatch[1];
    // Split FAQ section by h3 headings, then pair each heading with its answer content
    const faqParts = faqHtml.split(/<h3[^>]*>/);
    const faqItems: { "@type": string; name: string; acceptedAnswer: { "@type": string; text: string } }[] = [];
    for (const part of faqParts) {
      if (!part.trim()) continue;
      const h3End = part.indexOf("</h3>");
      if (h3End === -1) continue;
      const question = part.substring(0, h3End).replace(/<[^>]*>/g, "").trim();
      const answerHtml = part.substring(h3End + 5).trim();
      const answer = answerHtml.replace(/<[^>]*>/g, "").trim();
      if (question && answer) {
        faqItems.push({
          "@type": "Question",
          name: question,
          acceptedAnswer: {
            "@type": "Answer",
            text: answer,
          },
        });
      }
    }
    if (faqItems.length > 0) {
      faqJsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems,
      };
    }
  }

  // Breadcrumb structured data
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.listingflare.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://www.listingflare.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* Nav */}
      <nav className="border-b border-gray-100 px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Link href="/" className="font-serif text-xl font-bold text-gray-900">
            Listing<span className="text-brand-500">Flare</span>
          </Link>
          <Link
            href="/blog"
            className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors"
          >
            &larr; All Articles
          </Link>
        </div>
      </nav>

      {/* Article */}
      <article className="mx-auto max-w-3xl px-6 py-12">
        {/* Header */}
        <header>
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-700">
            {post.category}
          </span>
          <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
            {post.title}
          </h1>
          {/* Byline. Each item stays on one line; on phones the original date is hidden when there is an update. */}
          <div className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] text-gray-500 sm:gap-x-2 sm:text-sm">
            <a href="/about" className="whitespace-nowrap font-medium text-gray-700 hover:text-brand-600 transition-colors">Kelvin Spratt</a>
            <span aria-hidden="true" className={post.updated && post.updated !== post.date ? "hidden sm:inline" : undefined}>&middot;</span>
            <time dateTime={post.date} className={post.updated && post.updated !== post.date ? "hidden whitespace-nowrap sm:inline" : "whitespace-nowrap"}>
              {new Date(post.date).toLocaleDateString("en-US", { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" })}
            </time>
            {post.updated && post.updated !== post.date && (
              <>
                <span aria-hidden="true">&middot;</span>
                <span className="whitespace-nowrap">
                  Updated <time dateTime={post.updated}>{new Date(post.updated).toLocaleDateString("en-US", { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" })}</time>
                </span>
              </>
            )}
            <span aria-hidden="true">&middot;</span>
            <span className="whitespace-nowrap">{post.readingTime} min read</span>
          </div>
        </header>

        {/* Hero Image */}
        <div className="relative mt-8 aspect-[1200/630] w-full overflow-hidden rounded-xl bg-gray-100">
          <Image
            src={post.coverImage}
            alt={post.coverImageAlt}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>

        {/* Key Takeaways */}
        <div className="mt-8 rounded-xl border border-brand-200 bg-gradient-to-br from-brand-50 to-white p-6">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand-700">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            Key Takeaways
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">
            {post.description.replace(/^key takeaways:\s*/i, "")}
          </p>
          <p className="mt-3 text-xs text-gray-500">
            {post.readingTime} min read
          </p>
        </div>

        {/* Table of Contents */}
        {headings.length > 3 && (
          <nav className="mt-8 rounded-xl border border-gray-200 bg-gray-50 p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500">
              In This Article
            </h2>
            <ol className="mt-3 space-y-1.5">
              {headings.map((h, i) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className="text-sm text-gray-600 hover:text-brand-600 transition-colors"
                  >
                    {i + 1}. {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Social Share */}
        <div className="mt-6 flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Share
          </span>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(articleUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-700"
            aria-label="Share on X (Twitter)"
          >
            <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-700"
            aria-label="Share on Facebook"
          >
            <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-700"
            aria-label="Share on LinkedIn"
          >
            <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
          </a>
          <CopyLinkButton url={articleUrl} />
        </div>

        {post.noindex && post.noindexReason !== "off-topic" && (
          <div className="mt-8 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <strong>This article is being updated.</strong> Prices, features, market figures and
            other details may have changed since it was written. Treat anything time-sensitive
            below as possibly out of date, and check current information before making decisions.
          </div>
        )}

        {/* Content */}
        <div
          className="blog-content mt-10 text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: contentWithIds }}
        />
        {contentWithIds.includes("data-template-customizer") && <TemplateCustomizerMount />}

        {/* Social Share Bottom */}
        <div className="mt-10 flex items-center gap-3 border-t border-gray-100 pt-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Share this article
          </span>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(articleUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-700"
            aria-label="Share on X (Twitter)"
          >
            <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-700"
            aria-label="Share on Facebook"
          >
            <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-700"
            aria-label="Share on LinkedIn"
          >
            <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
          </a>
        </div>
      </article>

      {/* Author Bio - E-E-A-T signal */}
      <section className="border-t border-gray-100 bg-white py-10">
        <div className="mx-auto max-w-3xl px-6">
          <div className="flex flex-col items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-6 text-center sm:flex-row sm:items-start sm:gap-5 sm:text-left">
            <Image
              src="/kelvin-spratt.jpg"
              alt="Kelvin Spratt, Founder and CEO of ListingFlare"
              width={64}
              height={64}
              className="h-16 w-16 flex-shrink-0 rounded-full object-cover"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                Written by
              </p>
              <Link href="/about" className="mt-1 block font-serif text-lg font-bold text-gray-900 hover:text-brand-600 transition-colors">
                Kelvin Spratt
              </Link>
              <p className="mt-1 text-sm text-gray-500">
                Founder &amp; CEO of ListingFlare
              </p>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Kelvin builds real estate software that helps listing agents
                capture more leads. His background in digital marketing, SEO,
                and conversion optimization drives everything ListingFlare
                does. When he is not building software, he is studying how
                buyers search for homes online and what makes them reach out
                to an agent.
              </p>
              <Link
                href="/about"
                className="mt-3 inline-flex items-center text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
              >
                Learn more about Kelvin
                <svg className="ml-1 h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="border-t border-gray-100 bg-brand-50 py-12">
        <div className="mx-auto max-w-xl px-6 text-center">
          <h2 className="font-serif text-xl font-bold text-gray-900">
            Turn your listings into leads
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Try ListingFlare free for 14 days. No credit card required.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/signup"
              className="rounded-lg bg-brand-500 px-6 py-3 text-center text-sm font-medium text-white hover:bg-brand-600 transition-colors"
            >
              Start Free Trial
            </Link>
            <Link
              href="/blog"
              className="rounded-lg border border-gray-300 px-6 py-3 text-center text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Read More Articles
            </Link>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="border-t border-gray-100 bg-gray-50 py-16">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="font-serif text-2xl font-bold text-gray-900">
              Keep Reading
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-all hover:border-brand-300 hover:shadow-md"
                >
                  <div className="relative h-36 w-full overflow-hidden bg-gray-100">
                    <Image
                      src={r.coverImage}
                      alt={r.coverImageAlt}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                      {r.category}
                    </span>
                    <h3 className="mt-1.5 font-serif text-base font-bold text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-2">
                      {r.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-gray-500">
                      {r.readingTime} min read
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="border-t border-gray-100 py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-2xl font-bold text-gray-900">
            Turn every listing into a lead machine
          </h2>
          <p className="mt-3 text-gray-600">
            ListingFlare creates stunning single-property websites with AI
            chatbot, lead capture, and instant follow-up, so you never miss a
            buyer.
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <Link
              href="/demo"
              className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
            >
              See a Demo
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600 transition-colors"
            >
              Start Free
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
