"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchBlogPosts } from "@/lib/blog-data";

export function useBlogPosts() {
  return useQuery({
    queryKey: ["blog-posts"],
    queryFn: fetchBlogPosts,
  });
}
