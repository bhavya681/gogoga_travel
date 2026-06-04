import { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import BlogListPage from "./BlogListPage";

export const metadata: Metadata = createPageMetadata({
  title: "Blog | B2B Travel Portal & Travel CRM Insights",
  description:
    "Expert guides on white label travel portals, travel agency CRM software, and AI-powered growth strategies for travel agents in India.",
  path: "/blog",
});

export default BlogListPage;
