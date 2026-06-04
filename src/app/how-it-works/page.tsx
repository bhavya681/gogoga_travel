import { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import HowItWorksPage from "./HowItWorksPage";

export const metadata: Metadata = createPageMetadata({
  title: "How It Works | AI Travel Planning Workflow",
  description:
    "See how GoGaga AI plans smart trips — from user query to branded proposal in 8 automated steps with smart package merging.",
  path: "/how-it-works",
});

export default HowItWorksPage;
