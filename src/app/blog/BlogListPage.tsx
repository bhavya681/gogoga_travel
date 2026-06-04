"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Loader2 } from "lucide-react";
import { PageShell } from "@/components/landing/LandingShell";
import { GlassCard } from "@/components/shared/GlassCard";
import { useBlogPosts } from "@/hooks/useBlogPosts";

export default function BlogListPage() {
  const { data: posts, isLoading } = useBlogPosts();

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-foreground">
          GoGaga <span className="text-gradient">Blog</span>
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Insights on B2B travel portals, CRM software, and AI-powered growth for travel professionals.
        </p>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-emerald-400" />
          </div>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts?.map((post, i) => (
              <motion.div key={post.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Link href={`/blog/${post.slug}`}>
                  <GlassCard className="group h-full overflow-hidden" glow>
                    <div className={`relative h-36 bg-gradient-to-br ${post.gradient} p-5`}>
                      <span className="relative inline-flex rounded-full border border-border bg-secondary/60 px-2.5 py-1 text-[10px] text-emerald-400">{post.category}</span>
                      <BookOpen className="absolute bottom-3 right-3 h-6 w-6 text-white/10" />
                    </div>
                    <div className="p-5">
                      <p className="mb-2 text-[10px] text-muted-foreground">{post.date} • {post.readTime}</p>
                      <h2 className="mb-2 font-semibold text-foreground group-hover:text-emerald-400 transition-colors line-clamp-2">{post.title}</h2>
                      <p className="mb-3 text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-400">Read more <ArrowRight className="h-3 w-3" /></span>
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}
