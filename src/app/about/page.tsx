import { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import AboutPageClient from "./AboutPage";

export const metadata: Metadata = createPageMetadata({
  title: "About GoGaga Holidays | AI B2B Travel Platform India",
  description:
    "Learn about GoGaga Holidays — India's leading AI-powered B2B white-label travel portal for agents, startups, and franchise owners.",
  path: "/about",
});

export default AboutPageClient;
