"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { PageShell } from "@/components/landing/LandingShell";
import { JsonLd } from "@/components/shared/JsonLd";
import { BlogPost } from "@/lib/blog-data";
import { CTA } from "@/components/landing/CTA";

export default function BlogPostPage({ post, url }: { post: BlogPost; url: string }) {
  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          author: { "@type": "Organization", name: "GoGaga Holidays" },
          publisher: { "@type": "Organization", name: "GoGaga Holidays" },
          mainEntityOfPage: url,
        }}
      />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <Link href="/blog" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-emerald-400">
          <ArrowLeft className="h-4 w-4" /> Back to Blog
        </Link>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="mb-4 inline-flex rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">{post.category}</span>
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">{post.title}</h1>
          <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{post.date}</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{post.readTime}</span>
          </div>
          <div className={`mt-8 rounded-2xl bg-gradient-to-br ${post.gradient} p-8 sm:p-12`}>
            <p className="text-lg leading-relaxed text-slate-200">{post.excerpt}</p>
          </div>
          <div className="prose prose-invert mt-8 max-w-none">
            <p className="text-muted-foreground leading-relaxed">
              GoGaga Holidays empowers travel agents across India with AI-powered itinerary building,
              CRM automation, and white-label branding. Whether you&apos;re looking for the best B2B travel portal
              in India or a comprehensive travel agency CRM software, GoGaga provides everything you need
              to scale your travel business without operational overhead.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our AI itinerary builder for travel agents generates complete day-by-day plans with live pricing,
              smart destination merging, and branded PDF proposals — all under your own brand. Join 3,000+
              travel professionals who&apos;ve transformed their business with GoGaga&apos;s white label travel portal.
            </p>
          </div>
        </motion.div>
      </article>
      <CTA />
    </PageShell>
  );
}
