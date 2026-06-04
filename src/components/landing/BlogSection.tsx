"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Loader2 } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { useBlogPosts } from "@/hooks/useBlogPosts";

export function BlogSection() {
  const { data: posts, isLoading } = useBlogPosts();

  return (
    <section id="blog" className="section-surface relative">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-emerald-500/5" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Travel Business Insights"
          title="Latest from the"
          highlight="GoGaga Blog"
          description="Expert guides on B2B travel portals, CRM software, and AI-powered growth for travel agents."
        />

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-emerald-400" />
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {posts?.slice(0, 5).map((post) => (
              <motion.div key={post.slug} variants={fadeInUp}>
                <Link href={`/blog/${post.slug}`}>
                  <GlassCard className="group h-full overflow-hidden" glow>
                    <div
                      className={`relative h-40 bg-gradient-to-br ${post.gradient} p-6`}
                    >
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.2),transparent_70%)]" />
                      <span className="relative inline-flex rounded-full border border-border bg-secondary/60 px-2.5 py-1 text-[10px] font-medium text-emerald-400">
                        {post.category}
                      </span>
                      <BookOpen className="absolute bottom-4 right-4 h-8 w-8 text-white/10" />
                    </div>
                    <div className="p-5">
                      <div className="mb-2 flex items-center gap-2 text-[10px] text-muted-foreground">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="mb-2 line-clamp-2 font-semibold text-foreground group-hover:text-emerald-400 transition-colors">
                        {post.title}
                      </h3>
                      <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
                        {post.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 group-hover:gap-2 transition-all">
                        Read more <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}

        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-6 py-3 text-sm font-medium text-emerald-400 hover:bg-emerald-500/20 transition-colors"
          >
            View All Articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
