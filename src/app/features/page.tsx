import { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import FeaturesPage from "./FeaturesPage";

export const metadata: Metadata = createPageMetadata({
  title: "Features | AI Itinerary Builder & Travel CRM Software",
  description:
    "Explore GoGaga features: AI itinerary builder, smart package recommendations, CRM automation, WhatsApp automation, and white-label branding for travel agents.",
  path: "/features",
  keywords: ["itinerary builder for travel agents", "travel agency crm software", "white label travel portal"],
});

export default FeaturesPage;
